(() => {
  const toast = document.querySelector(".toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  const basic = document.querySelector("#basicCard");
  const premium = document.querySelector("#premiumCard");

  // Basic popup actions
  basic.querySelector(".basic-back").addEventListener("click", () => {
    basic.querySelector(".basic-result").textContent = "Download continued.";
    basic.classList.remove("is-cancelled");
    notify("You can continue your invoice download.");
  });
  basic.querySelector(".basic-confirm").addEventListener("click", () => {
    basic.classList.add("is-cancelled");
    basic.querySelector(".basic-icon span").textContent = "✓";
    basic.querySelector("h3").textContent = "Download Cancelled";
    basic.querySelector(".basic-description").textContent = "Your invoice download has been cancelled.";
    basic.querySelector(".basic-actions").innerHTML = '<button class="basic-back" type="button">Download Again</button><button class="basic-confirm" type="button">Done</button>';
    basic.querySelector(".basic-result").textContent = "";
    basic.querySelector(".basic-back").addEventListener("click", resetBasic);
    basic.querySelector(".basic-confirm").addEventListener("click", () => notify("Basic popup closed."));
    notify("Invoice download cancelled.");
  });
  function resetBasic() {
    basic.classList.remove("is-cancelled");
    basic.querySelector(".basic-icon span").textContent = "×";
    basic.querySelector("h3").textContent = "Cancel Download?";
    basic.querySelector(".basic-description").textContent = "Are you sure you want to cancel your invoice download?";
    basic.querySelector(".basic-actions").innerHTML = '<button class="basic-back" type="button">Go Back</button><button class="basic-confirm" type="button">Yes, Cancel</button>';
    basic.querySelector(".basic-result").textContent = "";
    basic.querySelector(".basic-back").addEventListener("click", () => notify("You can continue your invoice download."));
    basic.querySelector(".basic-confirm").addEventListener("click", () => {
      basic.classList.add("is-cancelled");
      basic.querySelector(".basic-icon span").textContent = "✓";
      basic.querySelector("h3").textContent = "Download Cancelled";
      basic.querySelector(".basic-description").textContent = "Your invoice download has been cancelled.";
      basic.querySelector(".basic-actions").innerHTML = '<button class="basic-back" type="button">Download Again</button><button class="basic-confirm" type="button">Done</button>';
      basic.querySelector(".basic-back").addEventListener("click", resetBasic);
      basic.querySelector(".basic-confirm").addEventListener("click", () => notify("Basic popup closed."));
      notify("Invoice download cancelled.");
    });
    notify("Download confirmation restored.");
  }

  // Premium popup actions
  premium.querySelector(".premium-back").addEventListener("click", () => {
    premium.querySelector(".premium-result").textContent = "Download is still available.";
    notify("Download will continue.");
  });
  premium.querySelector(".premium-confirm").addEventListener("click", () => {
    premium.classList.add("is-cancelled");
    premium.querySelector("h3").textContent = "Download Cancelled";
    premium.querySelector(".premium-description").textContent = "Your invoice download has been stopped. You can start it again anytime.";
    premium.querySelector(".premium-notice span:last-child").textContent = "Your invoice is safe and can be downloaded again.";
    premium.querySelector(".premium-actions").innerHTML = '<button class="premium-back" type="button">Download Again</button><button class="premium-confirm" type="button">Done ✓</button>';
    premium.querySelector(".premium-back").addEventListener("click", resetPremium);
    premium.querySelector(".premium-confirm").addEventListener("click", () => notify("Premium popup closed."));
    notify("Invoice download cancelled.");
  });
  function resetPremium() {
    premium.classList.remove("is-cancelled");
    premium.querySelector("h3").textContent = "Cancel Invoice Download?";
    premium.querySelector(".premium-description").textContent = "Your invoice hasn’t been downloaded yet. Do you want to stop this action?";
    premium.querySelector(".premium-notice span:last-child").textContent = "You can download it again anytime.";
    premium.querySelector(".premium-actions").innerHTML = '<button class="premium-back" type="button">Cancel Download</button><button class="premium-confirm" type="button">Continue Download <span>→</span></button>';
    premium.querySelector(".premium-result").textContent = "";
    premium.querySelector(".premium-back").addEventListener("click", () => notify("Download will continue."));
    premium.querySelector(".premium-confirm").addEventListener("click", () => {
      premium.classList.add("is-cancelled");
      premium.querySelector("h3").textContent = "Download Cancelled";
      premium.querySelector(".premium-description").textContent = "Your invoice download has been stopped. You can start it again anytime.";
      premium.querySelector(".premium-notice span:last-child").textContent = "Your invoice is safe and can be downloaded again.";
      premium.querySelector(".premium-actions").innerHTML = '<button class="premium-back" type="button">Download Again</button><button class="premium-confirm" type="button">Done ✓</button>';
      premium.querySelector(".premium-back").addEventListener("click", resetPremium);
      premium.querySelector(".premium-confirm").addEventListener("click", () => notify("Premium popup closed."));
      notify("Invoice download cancelled.");
    });
    notify("Download confirmation restored.");
  }

  // Reopen the confirmation state from each Download Invoice trigger.
  document.querySelector(".basic-trigger").addEventListener("click", resetBasic);
  document.querySelector(".premium-trigger").addEventListener("click", resetPremium);
})();