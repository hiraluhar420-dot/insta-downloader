const BACKEND_URL = "http://localhost:5000";

async function downloadReel() {
  const url = document.getElementById("urlInput").value.trim();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "Loading...";

  try {
    const res = await fetch(BACKEND_URL + "/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    const data = await res.json();
    if (data.error) {
      resultDiv.innerHTML = "<p class='text-red-500'>" + data.error + "</p>";
    } else {
      resultDiv.innerHTML = `
        <p><b>${data.title}</b></p>
        <img src="${data.thumbnail}" class="w-40 mb-2"/>
        <a href="${data.video}" target="_blank" class="bg-green-500 text-white px-4 py-2 rounded">Download Video</a>
      `;
    }
  } catch (err) {
    resultDiv.innerHTML = "<p class='text-red-500'>Error: " + err.message + "</p>";
  }
}
