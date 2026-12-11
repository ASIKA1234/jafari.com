(function () {
  var nav = document.getElementById("nav");
  var menuButton = document.getElementById("menuBtn");
  var navLinks = document.querySelectorAll("[data-nav]");

  function closeMenu() {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function setCurrentNav() {
    var hash = (window.location.hash || "#home").slice(1);
    var target = document.getElementById(hash);
    var section = target && target.closest("section[id]");
    var current = section ? section.id : "home";

    navLinks.forEach(function (link) {
      if (link.getAttribute("data-nav") === current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    closeMenu();
  }

  window.addEventListener("hashchange", setCurrentNav);
  setCurrentNav();
  document.getElementById("yr").textContent = new Date().getFullYear();

  menuButton.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  /* The checker evaluates the password locally and never sends it over the network. */
  var common = ["password", "123456", "12345678", "qwerty", "abc123", "letmein", "admin", "welcome", "iloveyou", "uganda", "kampala", "123456789", "password1", "111111"];
  var password = document.getElementById("pw");
  var bar = document.getElementById("bar");
  var verdict = document.getElementById("verdict");
  var tips = document.getElementById("tips");

  password.addEventListener("input", function () {
    var value = password.value;
    var advice = [];
    var score = 0;
    tips.textContent = "";

    if (!value) {
      bar.style.width = "0";
      verdict.textContent = "Waiting for a password";
      return;
    }

    var lower = value.toLowerCase();
    var isCommon = common.some(function (word) {
      return lower.indexOf(word) > -1;
    });

    if (value.length >= 8) score += 1;
    else advice.push("Use at least 12 characters. Yours has " + value.length + ".");
    if (value.length >= 12) score += 1;
    if (value.length >= 16) score += 1;

    var classes = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(function (pattern) {
      return pattern.test(value);
    }).length;
    score += classes - 1;

    if (classes < 3) advice.push("Mix upper and lower case, numbers and symbols.");
    if (/(.)\1{2,}/.test(value)) {
      score -= 1;
      advice.push("Avoid repeated characters like aaa or 111.");
    }
    if (/(0123|1234|2345|3456|abcd|qwer)/i.test(value)) {
      score -= 1;
      advice.push("Avoid simple sequences such as 1234 or qwerty.");
    }
    if (isCommon) {
      score = Math.min(score, 1);
      advice.push("This contains a very common password or word. Attackers try those first.");
    }

    score = Math.max(0, Math.min(6, score));
    var percentage = Math.round(score / 6 * 100);
    var label;
    var color;
    if (score <= 2) {
      label = "Weak";
      color = "var(--bad)";
    } else if (score <= 4) {
      label = "Fair";
      color = "var(--warn)";
    } else {
      label = "Strong";
      color = "var(--ok)";
    }

    bar.style.width = Math.max(percentage, 8) + "%";
    bar.style.background = color;
    verdict.textContent = label;
    if (label === "Strong" && !advice.length) advice.push("Good. Use a different password for every account.");
    if (label !== "Strong") advice.push("Tip: a passphrase of four random words is easy to remember and hard to guess.");

    advice.forEach(function (tip) {
      var item = document.createElement("li");
      item.textContent = tip;
      tips.appendChild(item);
    });
  });

  document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var status = document.getElementById("msg");

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email and message.";
      status.style.color = "var(--bad)";
      return;
    }

    var text = "Hello Jafari, my name is " + name + ". My email is " + email + ". Message: " + message;
    var link = document.createElement("a");
    link.href = "https://wa.me/256742158099?text=" + encodeURIComponent(text);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    status.style.color = "var(--ok)";
    status.textContent = "WhatsApp opened with your message ready to review and send.";
  });

  var installButton = document.getElementById("installAppBtn");
  var installStatus = document.getElementById("installStatus");
  var installPrompt = null;
  var isInstalled = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  if (isInstalled) installButton.hidden = true;

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    installPrompt = event;
  });

  installButton.addEventListener("click", async function () {
    if (!installPrompt) {
      installStatus.textContent = "On iPhone or iPad, tap Share then Add to Home Screen. On Android, open the browser menu and choose Install app or Add to Home screen.";
      return;
    }

    var prompt = installPrompt;
    installPrompt = null;
    await prompt.prompt();
    var choice = await prompt.userChoice;
    installStatus.textContent = choice.outcome === "accepted"
      ? "Jafari was added to your device."
      : "Install was cancelled. You can try again from your browser menu.";
  });

  window.addEventListener("appinstalled", function () {
    installPrompt = null;
    installButton.hidden = true;
    installStatus.textContent = "Jafari was added to your device.";
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./service-worker.js").catch(function (error) {
        console.error("Service worker registration failed:", error);
      });
    });
  }
})();
