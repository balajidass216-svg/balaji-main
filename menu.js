Maaf kijiye, aapko baar-baar chhote changes nahi maangne chahiye the. Neeche poora code hai. Original login, database query, `menu.js`, market loading, game click, wallet link aur baaki functions rakhe hain. ID turant dikhne ke liye `loadWallet()` mein sirf ID pehle set hoti hai; balance database se load hota hai.

```html
<!DOCTYPE html>
<html>
<head>
  <title>Home</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding-bottom: 82px;
      font-family: Arial, sans-serif;
      color: #202820;
      background: #f7faf7;
    }

    /* App title */
    .topHeader {
      height: 70px;
      padding: 0 20px;
      display: flex;
      align-items: center;
      background: #087a31;
      color: white;
      font-size: 25px;
      font-weight: bold;
      box-shadow: 0 2px 8px #0002;
    }

    /* Menu, ID, logo and wallet row */
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 10;
      height: 88px;
      padding: 0 12px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      align-items: center;
      background: white;
      box-shadow: 0 4px 12px #00000012;
    }

    .leftTools {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 5px;
    }

    #menuBtn {
      color: #075c31;
      font-size: 29px;
      line-height: 1;
      cursor: pointer;
    }

    #userId {
      display: inline-block;
      max-width: 105px;
      overflow: hidden;
      padding: 6px 9px;
      border-radius: 16px;
      background: #087a31;
      color: white;
      font-size: 11px;
      font-weight: bold;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .brandLogo {
      width: 68px;
      height: 68px;
      justify-self: center;
      border: 3px solid #d6c04a;
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #fffde9;
      color: #087a31;
      box-shadow: 0 2px 7px #0002;
      text-align: center;
      line-height: 1;
    }

    .brandLogo strong {
      font-size: 10px;
    }

    .brandLogo small {
      margin-top: 4px;
      color: #222;
      font-size: 8px;
      font-weight: bold;
    }

    #wallet {
      min-width: 90px;
      padding: 13px 10px;
      justify-self: end;
      border-radius: 26px;
      background: #0c9b50;
      color: white;
      text-align: center;
      font-size: 17px;
      font-weight: bold;
      box-shadow: 0 5px 14px #0c9b5040;
      cursor: pointer;
    }

    /* Action buttons */
    .actionBar {
      display: flex;
      gap: 10px;
      padding: 15px 16px 12px;
    }

    .actionBtn {
      flex: 1;
      padding: 13px 7px;
      border-radius: 16px;
      color: white;
      text-align: center;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 3px 8px #00000018;
    }

    .add {
      background: #0c9b50;
    }

    .withdraw {
      background: #e94e65;
    }

    .share {
      background: #477ee8;
    }

    /* Market heading */
    .marketHeading {
      margin: 6px 16px 14px;
      padding: 13px 15px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #eef7ef;
      color: #17683e;
      font-size: 15px;
      font-weight: bold;
    }

    /* Market cards */
    .container {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 0;
      padding: 0 16px 20px;
    }

    .btn {
      width: 100%;
      min-height: 190px;
      padding: 17px 14px;
      border: 3px solid #168b4a;
      border-radius: 28px;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 120px;
      grid-template-rows: auto auto auto;
      align-items: center;
      gap: 8px 10px;
      background: linear-gradient(145deg, #fff 20%, #f2fbf4);
      box-shadow: 0 5px 15px #168b4a20;
      text-align: left;
      cursor: pointer;
    }

    .gameName {
      grid-column: 1;
      grid-row: 1;
      padding: 4px 0 4px 13px;
      border-left: 3px solid #168b4a;
      color: #202020;
      font-size: 21px;
      font-weight: bold;
    }

    .gameNumber {
      grid-column: 1;
      grid-row: 2;
      width: fit-content;
      min-width: 82px;
      margin-left: 13px;
      padding: 7px 13px;
      border: 2px solid #b7e0c8;
      border-radius: 14px;
      background: #e4f6eb;
      color: #147344;
      font-size: 22px;
      font-weight: bold;
    }

    .gameTime {
      grid-column: 1;
      grid-row: 3;
      padding: 4px 0 4px 13px;
      border-left: 3px solid #168b4a;
      color: #777;
      font-size: 14px;
    }

    .status {
      grid-column: 2;
      grid-row: 1 / span 3;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .status img {
      width: 112px;
      height: 58px;
      margin-top: 0;
      padding: 8px;
      border: 3px solid white;
      border-radius: 35px;
      object-fit: contain;
      background: linear-gradient(#16aa59, #07843e);
      box-shadow: 0 5px 12px #07843e35;
    }

    /* Closed market card */
    .btn[style*="opacity"] {
      border-color: #d34f69;
      background: linear-gradient(145deg, #fff, #fff0f2);
      cursor: default;
    }

    .btn[style*="opacity"] .gameName,
    .btn[style*="opacity"] .gameTime {
      border-left-color: #d34f69;
    }

    .btn[style*="opacity"] .status img {
      background: linear-gradient(#ed7186, #d64761);
      box-shadow: 0 5px 12px #d6476135;
    }

    /* WhatsApp button */
    .whatsapp {
      position: fixed;
      right: 15px;
      bottom: 90px;
      z-index: 15;
      width: 54px;
      height: 54px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #25d366;
      color: white;
      font-size: 28px;
      text-decoration: none;
      box-shadow: 0 4px 10px #0003;
    }

    /* Bottom navigation */
    #bottomNav {
      position: fixed;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 20;
      width: 100%;
      height: 72px;
      padding: 5px 8px;
      border-top: 1px solid #e5e5e5;
      display: flex;
      align-items: center;
      justify-content: space-around;
      background: white;
      box-shadow: 0 -4px 14px #0000000c;
    }

    .navBtn {
      width: 22%;
      height: 54px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f1f3f1;
      color: #525252;
      font-size: 13px;
      cursor: pointer;
    }

    .navBtn.active {
      background: #0c9b50;
      color: white;
      font-weight: bold;
      box-shadow: 0 4px 10px #0c9b5040;
    }

    @media (min-width: 700px) {
      .container {
        max-width: 850px;
        margin-right: auto;
        margin-left: auto;
      }

      .actionBar,
      .marketHeading {
        max-width: 850px;
        margin-right: auto;
        margin-left: auto;
      }

      .btn {
        grid-template-columns: minmax(0, 1fr) 145px;
      }

      .status img {
        width: 135px;
      }
    }

    @media (max-width: 380px) {
      .toolbar {
        padding-right: 9px;
        padding-left: 9px;
      }

      #userId {
        max-width: 91px;
        padding: 6px 7px;
        font-size: 10px;
      }

      #wallet {
        min-width: 82px;
        padding: 12px 8px;
        font-size: 15px;
      }

      .btn {
        grid-template-columns: minmax(0, 1fr) 94px;
        gap: 8px;
        padding: 14px 9px;
      }

      .gameName {
        padding-left: 9px;
        font-size: 18px;
      }

      .gameNumber {
        margin-left: 9px;
      }

      .gameTime {
        padding-left: 9px;
        font-size: 12px;
      }

      .status img {
        width: 90px;
        height: 52px;
      }
    }
  </style>
</head>

<body>

  <header class="topHeader">BALAJI-DASS</header>

  <div class="toolbar">
    <div class="leftTools">
      <div id="menuBtn" onclick="openMenu()">☰</div>
      <div id="userId">ID: 0000</div>
    </div>

    <div class="brandLogo">
      <strong>BALAJI-DASS</strong>
      <small>SATTA-KING</small>
    </div>

    <!-- CLICKABLE WALLET -->
    <div id="wallet" onclick="goWallet()">₹ 0</div>
  </div>

  <div class="actionBar">
    <div class="actionBtn add" onclick="go('deposit.html')">Add Money</div>
    <div class="actionBtn withdraw" onclick="go('withdraw.html')">Withdraw</div>
    <div class="actionBtn share" onclick="shareApp()">Share</div>
  </div>

  <div class="marketHeading">
    <span>▮ LIVE MARKETS</span>
    <span>⟳ Refresh</span>
  </div>

  <div class="container" id="container"></div>

  <a class="whatsapp"
     href="https://api.whatsapp.com/send?phone=919053922906"
     target="_blank">💬</a>

  <!-- UPDATED NAV -->
  <div id="bottomNav">
    <div class="navBtn active">Home</div>
    <div class="navBtn">Game</div>
    <div class="navBtn" onclick="goWallet()">Wallet</div>
    <div class="navBtn">Profile</div>
  </div>

  <script src="menu.js"></script>

  <script>
    const user = JSON.parse(localStorage.getItem("user"));

    if(!user){
      window.location.href = "index.html";
    }

    const client = supabase.createClient(
      "https://katbdbzoufiblnnsoxkk.supabase.co",
      "sb_publishable_--fdpQMmSlUyt2ywjUErgQ_LXGvQH-a"
    );

    async function loadWallet(){
      document.getElementById("userId").innerText = "ID: " + user.id;

      const { data } = await client
        .from("login")
        .select("balance")
        .eq("id", user.id)
        .single();

      if(data){
        document.getElementById("wallet").innerText = "₹ " + data.balance;
        document.getElementById("userId").innerText = "ID: " + user.id;
      }
    }

    function checkStatus(openTime, closeTime){
      if(!openTime || !closeTime) return false;

      let now = new Date();

      const [oh, om] = openTime.split(":");
      const [ch, cm] = closeTime.split(":");

      let open = new Date();
      open.setHours(oh, om, 0);

      let close = new Date();
      close.setHours(ch, cm, 0);

      if(close < open){
        close.setDate(close.getDate() + 1);
        if(now < open){
          now.setDate(now.getDate() + 1);
        }
      }

      return (now >= open && now <= close);
    }

    async function loadButtons(){

      let { data } = await client
      .from("Game result")
      .select("name, number, open, close");

      data.sort((a, b) => {
        return checkStatus(b.open, b.close) - checkStatus(a.open, a.close);
      });

      let container = document.getElementById("container");
      container.innerHTML = "";

      data.forEach(item => {

        let isOpen = checkStatus(item.open, item.close);

        let btn = document.createElement("div");
        btn.className = "btn";

        btn.innerHTML = `
          <div class="gameName">${item.name}</div>
          <div class="gameNumber">${item.number || '**'}</div>
          <div class="gameTime">${item.open} - ${item.close}</div>
          <div class="status">
            <img src="${isOpen 
              ? 'https://cdn-icons-png.flaticon.com/512/190/190411.png' 
              : 'https://cdn-icons-png.flaticon.com/512/463/463612.png'}">
          </div>
        `;

        if(isOpen){
          btn.onclick = () => {
            localStorage.setItem("market", item.name);
            window.location.href = "game.html";
          };
        } else {
          btn.style.opacity = "0.6";
        }

        container.appendChild(btn);
      });
    }

    function go(page){
      window.location.href = page;
    }

    function shareApp(){
      navigator.share({
        title: "My App",
        text: "Join now",
        url: window.location.href
      });
    }

    function goWallet(){
      window.location.href = "wallet.html";
    }

    function logout(){
      localStorage.removeItem("user");
      window.location.href = "index.html";
    }

    loadWallet();
    loadButtons();

    setInterval(()=>{
      loadButtons();
      loadWallet();
    },60000);
  </script>

</body>
</html>
```
