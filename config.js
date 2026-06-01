let rootPath = "https://mysite.itvarsity.org/api/ContactBook/";
let apiKey = checkApiKey();

function checkApiKey() {
  let key = localStorage.getItem("apiKey");
  if (!key) {
    window.open("enter-api-key.html", "_self");
    return null;
  }
  return key;
}

// Check if we're on API key page to avoid redirect loop
if (!window.location.href.includes("enter-api-key.html") && !apiKey) {
  window.open("enter-api-key.html", "_self");
}
