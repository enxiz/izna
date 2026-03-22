const API_URL = 'https://script.google.com/macros/s/AKfycbxNNceAuQ6RaePsjqc4658WSXjyfHvolOHUm5xVqcsQLgwAaq15c9umfIMP6Sz-4UthWQ/exec'; 

async function searchData() {
  const input = document.getElementById('searchInput').value.trim();
  const resultDiv = document.getElementById('result');
  
  if (!input) {
    resultDiv.innerHTML = '<p style="color:#1e88e5;">✨ 請輸入 FB 名字搜尋</p>';
    return;
  }

  resultDiv.innerHTML = '<div class="loader"></div><p>正在從雲端查詢中...</p>';

  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    
    // 篩選名字符合的人
    const userItems = data.filter(item => item['FB'] === input);
    
    if (userItems.length === 0) {
      resultDiv.innerHTML = '<p>查無須二補項目（可能已寄出或尚未到台）</p>';
      return;
    }

    let itemTotal = 0;
    let fee = 20; // 固定包材手續費
    let html = '<div class="card-container">';
    
    userItems.forEach(item => {
      const price = parseInt(item['金額']) || 0; 
      itemTotal += price;
      
      html += `
        <div class="card">
          <div class="tag">${item['商品']}</div>
          <p><strong>版本：</strong>${item['專輯版本']}</p>
          <p><strong>類型：</strong>${item['類型']}</p>
          <p><strong>明細：</strong>${item['總覽']}</p>
          <p class="price">$${price}</p>
        </div>
      `;
    });
    
    let finalTotal = itemTotal + fee;
    
    html += `</div>
      <div class="summary-box">
        <p>物品小計：$${itemTotal} + 包材手續：$${fee}</p>
        <div class="total-box">總計應付：<span>$${finalTotal}</span></div>
      </div>
      
      <div class="instruction">
        <p>📋 <strong>賣貨便自填單請這樣寫：</strong></p>
        <ul>
          <li>商品名稱：<b class="highlight">${input}</b></li>
          <li>單價：<b class="highlight">${finalTotal}</b></li>
          <li>數量：<b class="highlight">1</b></li>
        </ul>
      </div>

      <a href="https://myship.7-11.com.tw/cart/easy/GM2603226198395" class="buy-btn" target="_blank">🛒 前往賣貨便下單</a>
    `;
    
    resultDiv.innerHTML = html;

  } catch (err) {
    resultDiv.innerHTML = '<p style="color:red;">❌ 連線失敗，請檢查 GAS 權限設定。</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('searchBtn');
  if (btn) btn.addEventListener('click', searchData);
  document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchData();
  });
});