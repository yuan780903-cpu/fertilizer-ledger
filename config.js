/* 肥料出貨核銷帳 設定檔
   這個專案是公開的,此檔只能放「可公開」的資訊。
   用戶端 ID 可以公開;「用戶端密鑰」與 Gemini 金鑰絕對不可寫在這裡。 */
window.FL_CONFIG = {
  /* Google OAuth 用戶端 ID(Google Cloud > 憑證 > OAuth 用戶端 ID,類型選「網頁應用程式」) */
  CLIENT_ID: '925102054628-nsoj0u4fvc4htc7arc10ppku7dh1ru75.apps.googleusercontent.com',

  /* 允許的 Google 帳號:信箱轉小寫後的 SHA-256 雜湊,不放信箱原文 */
  OWNER_HASH: '1f51229bc4d4c0e90a8f1cc9e402397fda625d34919f73f71dc0850ba2de5e23',

  /* 大遠雲端裡的主資料夾名稱 */
  ROOT: '肥料出貨核銷系統',

  /* 自動辨識用的 Gemini 型號,由前往後輪流嘗試;第一個是目前最省錢的現行型號,
     若將來退役,會自動改試第二個(官方「永遠指向最新版」的別名) */
  GEMINI_MODELS: ['gemini-3.5-flash-lite', 'gemini-flash-latest']
};
