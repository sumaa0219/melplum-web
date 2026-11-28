/**
 * めるぷらむ キャスト写真 提出受け口（Google Apps Script）
 * ------------------------------------------------------------
 * 使い方（初回のみ）
 *   1. このファイルと Master.gs を Apps Script プロジェクトに貼る
 *   2. エディタで setup を実行 → 権限を許可
 *      → Drive に melplum-cast-submit/ と台帳スプレッドシートができる
 *      → 実行ログに SUBMIT_TOKEN と各URLが出る
 *   3. 「デプロイ > 新しいデプロイ > ウェブアプリ」
 *      次のユーザーとして実行: 自分 / アクセスできるユーザー: 全員
 *   4. ウェブアプリURL をツールの設定（src/config.ts の SUBMIT_ENDPOINT）へ、
 *      SUBMIT_TOKEN をツールの共有URLの ?t= に付ける
 *
 * 設定値はすべてスクリプトプロパティ（プロジェクトの設定 > スクリプト プロパティ）
 *   SUBMIT_TOKEN       提出用の共有トークン（setup が自動発行）
 *   ROOT_FOLDER_ID     Drive ルートフォルダID（setup が自動設定）
 *   SHEET_ID           台帳スプレッドシートID（setup が自動設定）
 *   DEADLINE           締切 ISO8601（既定 2026-11-28T23:59:59+09:00）
 *   NOTIFY_EMAIL       提出通知メールの宛先（既定: スクリプト所有者）
 *   DISCORD_WEBHOOK_URL 任意。設定した場合のみ運営チャンネルへ通知
 *   NEXT_FILE_NO       新規ファイル番号の次の値（既定 38）
 *   NEXT_CAST_ID       新規 cast id の次の値（既定 33）
 * ------------------------------------------------------------
 */

var TZ = 'Asia/Tokyo';
var ROOT_NAME = 'melplum-cast-submit';
var SHEET_NAME = 'めるぷらむ キャスト写真 提出台帳';
var LEDGER = '台帳';
var LOG = '提出ログ';
var PALETTE = ['#FFB3CC', '#D8B4F8', '#FFD4B3', '#B8E4FF', '#B8FFD4', '#FFE4B3'];
var SLOTS = ['main', 'cropped', 'icon'];
var SLOT_SIZE = { main: [1200, 675], cropped: [400, 500], icon: [500, 500] };

var HEAD = ['id', '名前', 'X ID', '役職', '期生', 'カラー', '好きなこと', '一言',
  'ファイル名', '現行写真', '回答', '運営ステータス', '公開保留', '締切後', '版',
  '最終提出日時', '提出ID', 'DriveフォルダURL', 'crops', '運営メモ'];
var C = {};
HEAD.forEach(function (h, i) { C[h] = i; });

var LOG_HEAD = ['提出ID', '提出日時', 'id', '名前', '期生', 'X ID', '回答', '版',
  'ファイル名', '締切後', 'DriveフォルダURL', '一言', '好きなこと'];

/* ============================================================
 * 初期セットアップ
 * ============================================================ */
function setup() {
  var props = PropertiesService.getScriptProperties();
  var p = props.getProperties();

  if (!p.SUBMIT_TOKEN) props.setProperty('SUBMIT_TOKEN', Utilities.getUuid().replace(/-/g, '').slice(0, 24));
  if (!p.DEADLINE) props.setProperty('DEADLINE', '2026-11-28T23:59:59+09:00');
  if (!p.NOTIFY_EMAIL) props.setProperty('NOTIFY_EMAIL', Session.getEffectiveUser().getEmail());
  if (!p.NEXT_FILE_NO) props.setProperty('NEXT_FILE_NO', '38');
  if (!p.NEXT_CAST_ID) props.setProperty('NEXT_CAST_ID', '33');

  var root;
  if (p.ROOT_FOLDER_ID) {
    root = DriveApp.getFolderById(p.ROOT_FOLDER_ID);
  } else {
    root = DriveApp.createFolder(ROOT_NAME);
    props.setProperty('ROOT_FOLDER_ID', root.getId());
  }
  var deploy = child_(root, 'deploy');
  var casts = path_(deploy, ['public', 'assets', 'casts']);
  child_(casts, 'cropped');
  child_(casts, 'icon');
  child_(deploy, 'scripts');
  child_(root, 'submissions');
  writeText_(deploy, 'README.md', deployReadme_());

  var ss;
  if (p.SHEET_ID) {
    ss = SpreadsheetApp.openById(p.SHEET_ID);
  } else {
    ss = SpreadsheetApp.create(SHEET_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(root);
    props.setProperty('SHEET_ID', ss.getId());
  }
  initSheets_(ss);

  // 台帳に運営メニューを出す（スタンドアロンなのでインストール型トリガー）
  var hasTrigger = ScriptApp.getProjectTriggers().some(function (t) {
    return t.getHandlerFunction() === 'onOpenLedger_';
  });
  if (!hasTrigger) ScriptApp.newTrigger('onOpenLedger_').forSpreadsheet(ss).onOpen().create();

  regenerateSettings_();
  showConfig();
}

function showConfig() {
  var p = PropertiesService.getScriptProperties().getProperties();
  Logger.log('SUBMIT_TOKEN = ' + p.SUBMIT_TOKEN);
  Logger.log('DEADLINE     = ' + p.DEADLINE);
  Logger.log('NOTIFY_EMAIL = ' + p.NOTIFY_EMAIL);
  Logger.log('Drive ルート = https://drive.google.com/drive/folders/' + p.ROOT_FOLDER_ID);
  Logger.log('台帳         = https://docs.google.com/spreadsheets/d/' + p.SHEET_ID);
}

function initSheets_(ss) {
  var led = ss.getSheetByName(LEDGER);
  if (!led) {
    led = ss.getSheets()[0];
    led.setName(LEDGER);
  }
  if (led.getLastRow() === 0) {
    led.appendRow(HEAD);
    var rows = CAST_MASTER.map(function (m) {
      var r = new Array(HEAD.length).fill('');
      r[C['id']] = m.id;
      r[C['名前']] = m.name;
      r[C['X ID']] = m.twitter;
      r[C['役職']] = m.role || '';
      r[C['期生']] = m.generation;
      r[C['カラー']] = m.color;
      r[C['好きなこと']] = m.likes;
      r[C['一言']] = m.message;
      r[C['ファイル名']] = m.fileName;
      r[C['現行写真']] = !!m.hasPhoto;
      r[C['回答']] = '未回答';
      r[C['公開保留']] = false;
      r[C['締切後']] = false;
      r[C['版']] = 0;
      return r;
    });
    led.getRange(2, 1, rows.length, HEAD.length).setValues(rows);
    led.setFrozenRows(1);
    led.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#FFE4EF');
    led.getRange(2, C['公開保留'] + 1, 300, 1).insertCheckboxes();
    led.getRange(2, C['締切後'] + 1, 300, 1).insertCheckboxes();
    led.getRange(2, C['現行写真'] + 1, 300, 1).insertCheckboxes();
    var rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['未確認', 'OK', '差し戻し', '掲載済'], true).build();
    led.getRange(2, C['運営ステータス'] + 1, 300, 1).setDataValidation(rule);
    // 未回答を目立たせる
    var cf = SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$K2="未回答"').setBackground('#FFF3CD')
      .setRanges([led.getRange(2, 1, 300, HEAD.length)]).build();
    var cf2 = SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$L2="差し戻し"').setBackground('#F8D7DA')
      .setRanges([led.getRange(2, 1, 300, HEAD.length)]).build();
    led.setConditionalFormatRules([cf, cf2]);
  }
  var log = ss.getSheetByName(LOG);
  if (!log) {
    log = ss.insertSheet(LOG);
    log.appendRow(LOG_HEAD);
    log.setFrozenRows(1);
    log.getRange(1, 1, 1, LOG_HEAD.length).setFontWeight('bold').setBackground('#EDE0FF');
  }
}

/* ============================================================
 * 台帳メニュー
 * ============================================================ */
function onOpenLedger_(e) {
  SpreadsheetApp.getUi().createMenu('めるぷらむ')
    .addItem('settings.json を再生成', 'menuRegenerate')
    .addItem('deploy フォルダを作り直す（公開保留・差し戻しを反映）', 'menuRebuildDeploy')
    .addToUi();
}
function menuRegenerate() {
  var n = regenerateSettings_();
  SpreadsheetApp.getActive().toast('settings.json を再生成しました（' + n + '名）');
}
function menuRebuildDeploy() {
  var n = rebuildDeploy();
  SpreadsheetApp.getActive().toast('deploy を作り直しました（画像 ' + n + '名分）');
}

/* ============================================================
 * Web アプリ
 * ============================================================ */
function doGet(e) {
  var q = (e && e.parameter) || {};
  var p = PropertiesService.getScriptProperties().getProperties();
  var res = { ok: true, service: 'melplum-cast-submit', deadline: p.DEADLINE };
  if (q.t !== undefined) res.tokenValid = (q.t === p.SUBMIT_TOKEN);
  if (q.t === p.SUBMIT_TOKEN && q.id) {
    var hit = findRowById_(Number(q.id));
    if (hit) res.member = { id: Number(q.id), answer: hit.row[C['回答']], version: hit.row[C['版']], review: hit.row[C['運営ステータス']] };
  }
  return json_(res);
}

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: '送信データを読めませんでした' });
  }
  var props = PropertiesService.getScriptProperties();
  if (!body.token || body.token !== props.getProperty('SUBMIT_TOKEN')) {
    return json_({ ok: false, error: '提出用URLが正しくありません（トークン不一致）。運営から案内されたURLを開き直してください' });
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(60000)) return json_({ ok: false, error: '混み合っています。少し待ってからもう一度送信してください' });
  try {
    return json_(handleSubmit_(body));
  } catch (err) {
    console.error(err && err.stack || err);
    return json_({ ok: false, error: 'サーバー側でエラーが起きました: ' + (err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function handleSubmit_(b) {
  var p = PropertiesService.getScriptProperties().getProperties();
  var mode = b.mode === 'keep' ? 'keep' : 'submit';
  var m = b.member || {};
  if (b.consent !== true) return { ok: false, error: '掲載同意のチェックが必要です' };
  var gen = Number(m.generation);
  if ([1, 2, 3].indexOf(gen) < 0) return { ok: false, error: '期生が不正です' };

  var twitter = normX_(m.twitter);
  var likes = clip_(m.likes, 200);
  var message = clip_(m.message, 200);
  if (!twitter) return { ok: false, error: 'X ID を入力してください' };

  // 対象行の特定（ファイル名はクライアントの値を信用せず台帳から決める）
  var ss = SpreadsheetApp.openById(p.SHEET_ID);
  var led = ss.getSheetByName(LEDGER);
  var hit = null;
  if (m.id && gen !== 3) hit = findRowById_(Number(m.id));
  if (!hit && gen === 3) hit = findGen3_(Number(m.id), twitter);
  if (!hit && gen !== 3) return { ok: false, error: 'キャスト一覧に見つかりませんでした（id=' + m.id + '）。運営に連絡してください' };

  if (!hit) {
    var name = clip_(m.name, 40);
    if (!name) return { ok: false, error: '名前を入力してください' };
    var id = Number(p.NEXT_CAST_ID || 33);
    var no = Number(p.NEXT_FILE_NO || 38);
    var base = twitter.replace('@', '').toLowerCase().replace(/[^a-z0-9_]/g, '') || ('cast' + id);
    var r = new Array(HEAD.length).fill('');
    r[C['id']] = id;
    r[C['名前']] = name;
    r[C['X ID']] = twitter;
    r[C['期生']] = 3;
    r[C['カラー']] = PALETTE[(id - 1) % PALETTE.length];
    r[C['ファイル名']] = pad2_(no) + '_' + base + '.jpg';
    r[C['現行写真']] = false;
    r[C['回答']] = '未回答';
    r[C['公開保留']] = true;   // 3期生は 12/1 公開まで保留
    r[C['締切後']] = false;
    r[C['版']] = 0;
    led.appendRow(r);
    PropertiesService.getScriptProperties().setProperties({ NEXT_CAST_ID: String(id + 1), NEXT_FILE_NO: String(no + 1) });
    hit = findRowById_(id);
  }

  var row = hit.row;
  if (mode === 'keep' && row[C['現行写真']] !== true) {
    return { ok: false, error: '現在サイトに写真が無いため「現行のまま」は選べません。写真を提出してください' };
  }

  var outputs = (b.images && b.images.outputs) || {};
  if (mode === 'submit') {
    for (var i = 0; i < SLOTS.length; i++) {
      if (!outputs[SLOTS[i]] || !outputs[SLOTS[i]].base64) return { ok: false, error: '写真が3種そろっていません（' + SLOTS[i] + '）' };
    }
  }

  var now = new Date();
  var stamp = Utilities.formatDate(now, TZ, 'yyyyMMdd-HHmm');
  var version = Number(row[C['版']] || 0) + 1;
  var fileName = String(row[C['ファイル名']]);
  var fileBase = fileName.replace(/\.jpg$/i, '');
  var submissionId = 'S' + Utilities.formatDate(now, TZ, 'yyyyMMddHHmmss') + '-' + row[C['id']] + '-v' + version;
  var late = now.getTime() > new Date(p.DEADLINE || '2100-01-01T00:00:00+09:00').getTime();

  // 版フォルダ
  var root = DriveApp.getFolderById(p.ROOT_FOLDER_ID);
  var subRoot = child_(root, 'submissions');
  var vFolder = child_(child_(subRoot, fileBase), 'v' + version + '_' + stamp + (mode === 'keep' ? '_keep' : ''));

  var crops = null;
  if (mode === 'submit') {
    SLOTS.forEach(function (s) {
      vFolder.createFile(blob_(outputs[s], s + '.jpg'));
    });
    var orig = child_(vFolder, 'originals');
    ((b.images && b.images.originals) || []).forEach(function (o, idx) {
      var slots = (o.slots || []).join('+') || ('src' + idx);
      orig.createFile(blob_(o, slots + '__' + safeName_(o.name || ('original' + idx))));
    });
    crops = b.crops || null;
  }

  // 台帳を更新
  var rIdx = hit.index;
  var upd = row.slice();
  upd[C['X ID']] = twitter;
  if (likes) upd[C['好きなこと']] = likes;
  if (message) upd[C['一言']] = message;
  if (Number(upd[C['期生']]) === 3 && m.name) upd[C['名前']] = clip_(m.name, 40);
  upd[C['回答']] = mode === 'keep' ? 'keep' : 'submitted';
  upd[C['運営ステータス']] = '未確認';
  upd[C['締切後']] = late;
  upd[C['版']] = version;
  upd[C['最終提出日時']] = Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm:ss');
  upd[C['提出ID']] = submissionId;
  upd[C['DriveフォルダURL']] = vFolder.getUrl();
  if (mode === 'submit') {
    upd[C['crops']] = crops ? JSON.stringify(crops) : '';
    upd[C['現行写真']] = true;
  }
  led.getRange(rIdx, 1, 1, HEAD.length).setValues([upd]);

  // この提出1件分の settings.json
  var single = memberSettings_(upd);
  writeText_(vFolder, 'settings.json', JSON.stringify(settingsDoc_([single]), null, 2));

  // deploy 反映（公開保留・締切後は反映しない）
  if (mode === 'submit' && isEligible_(upd)) copyOutputsToDeploy_(vFolder, fileName);
  regenerateSettings_();

  ss.getSheetByName(LOG).appendRow([submissionId, upd[C['最終提出日時']], upd[C['id']], upd[C['名前']],
    upd[C['期生']], twitter, upd[C['回答']], version, fileName, late, vFolder.getUrl(), upd[C['一言']], upd[C['好きなこと']]]);

  notify_(upd, mode, version, late, vFolder.getUrl(), p);

  return {
    ok: true, submissionId: submissionId, version: version, fileName: fileName,
    status: upd[C['回答']], late: late, folderUrl: vFolder.getUrl()
  };
}

/* ============================================================
 * settings.json / deploy
 * ============================================================ */
function isEligible_(r) {
  return (r[C['回答']] === 'submitted' || r[C['回答']] === 'keep') &&
    r[C['運営ステータス']] !== '差し戻し' && r[C['公開保留']] !== true && r[C['締切後']] !== true;
}

function memberSettings_(r) {
  var fn = String(r[C['ファイル名']]);
  var crops = null;
  try { crops = r[C['crops']] ? JSON.parse(r[C['crops']]) : null; } catch (e) { crops = null; }
  var o = {
    id: Number(r[C['id']]),
    name: String(r[C['名前']]),
    twitter: String(r[C['X ID']]),
    generation: Number(r[C['期生']]),
    color: String(r[C['カラー']]),
    likes: String(r[C['好きなこと']]),
    message: String(r[C['一言']]),
    image: '/assets/casts/' + fn,
    files: {
      main: 'public/assets/casts/' + fn,
      cropped: 'public/assets/casts/cropped/' + fn,
      icon: 'public/assets/casts/icon/' + fn
    },
    crops: crops,
    submittedAt: r[C['最終提出日時']] ? String(r[C['最終提出日時']]) : null,
    submissionId: r[C['提出ID']] ? String(r[C['提出ID']]) : null,
    status: String(r[C['回答']])
  };
  if (r[C['役職']]) o.role = String(r[C['役職']]);
  return o;
}

function settingsDoc_(members) {
  return {
    version: 1,
    generatedAt: Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm:ssXXX"),
    generatedBy: 'melplum-cast-submit (Google Apps Script)',
    members: members
  };
}

/** 台帳から deploy/settings.json を作り直す。戻り値は掲載対象の人数 */
function regenerateSettings_() {
  var p = PropertiesService.getScriptProperties().getProperties();
  var rows = ledgerRows_();
  var members = rows.filter(function (x) { return isEligible_(x.row); })
    .map(function (x) { return memberSettings_(x.row); })
    .sort(function (a, b) { return a.id - b.id; });
  var deploy = child_(DriveApp.getFolderById(p.ROOT_FOLDER_ID), 'deploy');
  writeText_(deploy, 'settings.json', JSON.stringify(settingsDoc_(members), null, 2));
  return members.length;
}

/** deploy の画像を台帳の最新状態から作り直す */
function rebuildDeploy() {
  var p = PropertiesService.getScriptProperties().getProperties();
  var deploy = child_(DriveApp.getFolderById(p.ROOT_FOLDER_ID), 'deploy');
  var casts = path_(deploy, ['public', 'assets', 'casts']);
  [casts, child_(casts, 'cropped'), child_(casts, 'icon')].forEach(function (f) {
    var it = f.getFiles();
    while (it.hasNext()) it.next().setTrashed(true);
  });
  var n = 0;
  ledgerRows_().forEach(function (x) {
    var r = x.row;
    if (r[C['回答']] !== 'submitted' || !isEligible_(r)) return;
    var m = String(r[C['DriveフォルダURL']]).match(/folders\/([A-Za-z0-9_-]+)/);
    if (!m) return;
    copyOutputsToDeploy_(DriveApp.getFolderById(m[1]), String(r[C['ファイル名']]));
    n++;
  });
  regenerateSettings_();
  return n;
}

function copyOutputsToDeploy_(vFolder, fileName) {
  var p = PropertiesService.getScriptProperties().getProperties();
  var deploy = child_(DriveApp.getFolderById(p.ROOT_FOLDER_ID), 'deploy');
  var casts = path_(deploy, ['public', 'assets', 'casts']);
  var dest = { main: casts, cropped: child_(casts, 'cropped'), icon: child_(casts, 'icon') };
  SLOTS.forEach(function (s) {
    var it = vFolder.getFilesByName(s + '.jpg');
    if (!it.hasNext()) return;
    var src = it.next();
    trashByName_(dest[s], fileName);
    src.makeCopy(fileName, dest[s]);
  });
}

/* ============================================================
 * 通知
 * ============================================================ */
function notify_(r, mode, version, late, url, p) {
  var label = mode === 'keep' ? '現行のまま' : '写真提出';
  var subject = '[めるぷらむ] ' + label + ': ' + r[C['名前']] + '（' + r[C['期生']] + '期 / v' + version + '）' + (late ? ' ※締切後' : '');
  var text = [
    subject, '',
    'X: ' + r[C['X ID']],
    'ファイル名: ' + r[C['ファイル名']],
    '一言: ' + r[C['一言']],
    '好きなこと: ' + r[C['好きなこと']],
    'フォルダ: ' + url,
    '台帳: https://docs.google.com/spreadsheets/d/' + p.SHEET_ID
  ].join('\n');
  try {
    if (p.NOTIFY_EMAIL) MailApp.sendEmail(p.NOTIFY_EMAIL, subject, text);
  } catch (e) { console.warn('mail failed: ' + e); }
  if (p.DISCORD_WEBHOOK_URL) {
    try {
      // 3期生は名前を伏せる（運営チャンネルでも念のため）
      var content = Number(r[C['期生']]) === 3
        ? '📸 3期生の提出がありました（v' + version + '）' + (late ? ' ※締切後' : '') + '\n台帳: https://docs.google.com/spreadsheets/d/' + p.SHEET_ID
        : '📸 ' + subject + '\n' + url;
      UrlFetchApp.fetch(p.DISCORD_WEBHOOK_URL, {
        method: 'post', contentType: 'application/json',
        payload: JSON.stringify({ content: content }), muteHttpExceptions: true
      });
    } catch (e) { console.warn('webhook failed: ' + e); }
  }
}

/* ============================================================
 * ユーティリティ
 * ============================================================ */
function ledgerRows_() {
  var p = PropertiesService.getScriptProperties().getProperties();
  var sh = SpreadsheetApp.openById(p.SHEET_ID).getSheetByName(LEDGER);
  var last = sh.getLastRow();
  if (last < 2) return [];
  var vals = sh.getRange(2, 1, last - 1, HEAD.length).getValues();
  var out = [];
  vals.forEach(function (row, i) { if (row[C['id']] !== '') out.push({ index: i + 2, row: row }); });
  return out;
}
function findRowById_(id) {
  var rows = ledgerRows_();
  for (var i = 0; i < rows.length; i++) if (Number(rows[i].row[C['id']]) === id) return rows[i];
  return null;
}
function findGen3_(id, twitter) {
  var rows = ledgerRows_();
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i].row;
    if (Number(r[C['期生']]) !== 3) continue;
    if ((id && Number(r[C['id']]) === id) || normX_(r[C['X ID']]).toLowerCase() === twitter.toLowerCase()) return rows[i];
  }
  return null;
}
function normX_(s) {
  s = String(s || '').trim().replace(/^https?:\/\/(x|twitter)\.com\//i, '').replace(/[\/?].*$/, '').replace(/^@+/, '');
  s = s.replace(/[^A-Za-z0-9_]/g, '');
  return s ? '@' + s : '';
}
function clip_(s, n) { return String(s || '').replace(/\r\n?/g, '\n').trim().slice(0, n); }
function pad2_(n) { return n < 10 ? '0' + n : String(n); }
function safeName_(s) { return String(s).replace(/[\\\/:*?"<>|]/g, '_').slice(0, 120); }
function blob_(o, name) {
  var b64 = String(o.base64).replace(/^data:[^;]+;base64,/, '');
  return Utilities.newBlob(Utilities.base64Decode(b64), o.mimeType || 'image/jpeg', name);
}
function child_(parent, name) {
  var it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
function path_(parent, names) {
  return names.reduce(function (f, n) { return child_(f, n); }, parent);
}
function trashByName_(folder, name) {
  var it = folder.getFilesByName(name);
  while (it.hasNext()) it.next().setTrashed(true);
}
function writeText_(folder, name, text) {
  var it = folder.getFilesByName(name);
  if (it.hasNext()) {
    var f = it.next();
    f.setContent(text);
    while (it.hasNext()) it.next().setTrashed(true);
    return f;
  }
  return folder.createFile(name, text, name.slice(-5) === '.json' ? 'application/json' : 'text/plain');
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function deployReadme_() {
  return [
    '# deploy — 本番リポジトリ配置用パッケージ',
    '',
    'このフォルダは melplum-web リポジトリと同じ構造です。常に「台帳で採用中の最新状態」になっています。',
    '公開保留（3期生）・差し戻し・締切後の提出は含まれません。保留を外したら台帳メニュー「deploy フォルダを作り直す」を実行してください。',
    '',
    '## 反映手順',
    '1. この deploy フォルダをダウンロードして展開',
    '2. `public/` をリポジトリ直下へ上書きコピー',
    '3. リポジトリ直下で `python3 scripts/merge_cast_settings.py --settings <展開先>/settings.json --dry-run` で差分確認',
    '4. 問題なければ `--dry-run` を外して実行（src/data/cast.ts.bak が自動作成されます）',
    '5. `npm run dev` で /cast と対象の詳細ページを確認 → コミット → Vercel デプロイ',
    '',
    '※ status が keep のメンバーは画像ファイルを含みません（文面の更新のみ）。'
  ].join('\n');
}
