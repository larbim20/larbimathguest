// LarbiMath x Supabase: newsletter subscribe band + tiny DB helper.
// Posts go to the Supabase REST API with the public anon key.
// Database policies allow visitors to INSERT only (no reading data back).
(function () {
  var cfg = window.LM_SUPABASE;
  if (!cfg) return;

  function post(table, row) {
    return fetch(cfg.url + "/rest/v1/" + table, {
      method: "POST",
      headers: {
        apikey: cfg.anonKey,
        Authorization: "Bearer " + cfg.anonKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(row),
      keepalive: true
    });
  }

  // Public helper for future pages/features.
  window.LarbiMathDB = {
    subscribe: function (email) { return post("subscribers", { email: email }); },
    sendMessage: function (name, email, message) {
      return post("contact_messages", { name: name || null, email: email, message: message });
    }
  };

  function buildBand() {
    if (document.getElementById("lm-subscribe")) return;
    var band = document.createElement("section");
    band.id = "lm-subscribe";
    band.setAttribute("aria-label", "Subscribe to the Limitless Math newsletter");
    band.style.cssText =
      "background:#17171c;color:#f5f0e8;padding:56px 20px;text-align:center;" +
      "font-family:Georgia,'Times New Roman',serif;border-top:4px solid #d97706;";
    band.innerHTML =
      '<h2 style="font-family:Fraunces,Georgia,serif;font-size:30px;margin:0 0 10px;font-weight:600;">Free math tips, every week</h2>' +
      '<p style="margin:0 auto 22px;max-width:520px;font-size:16px;line-height:1.5;color:#d8d2c4;">Join the Limitless Math list for short lessons, practice questions and exam tips. No spam, ever.</p>' +
      '<form id="lm-subscribe-form" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;max-width:520px;margin:0 auto;">' +
      '<input id="lm-subscribe-email" type="email" required placeholder="Your email address" autocomplete="email" ' +
      'style="flex:1 1 260px;padding:13px 16px;border-radius:8px;border:1px solid #444;background:#fff;color:#17171c;font-size:16px;">' +
      '<button type="submit" style="padding:13px 26px;border-radius:8px;border:0;background:#d97706;color:#fff;font-size:16px;font-weight:700;cursor:pointer;">Subscribe</button>' +
      "</form>" +
      '<p id="lm-subscribe-msg" role="status" style="min-height:22px;margin:14px 0 0;font-size:15px;color:#f0b35e;"></p>';
    document.body.appendChild(band);

    var form = document.getElementById("lm-subscribe-form");
    var msg = document.getElementById("lm-subscribe-msg");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var email = document.getElementById("lm-subscribe-email").value.trim();
      if (!email) return;
      msg.textContent = "Subscribing...";
      window.LarbiMathDB.subscribe(email)
        .then(function (res) {
          if (res.ok) {
            msg.textContent = "You're in! Watch your inbox for the next lesson.";
            form.reset();
          } else if (res.status === 409) {
            msg.textContent = "You're already subscribed. Thank you!";
          } else {
            msg.textContent = "Something went wrong. Please try again.";
          }
        })
        .catch(function () {
          msg.textContent = "Connection problem. Please try again.";
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildBand);
  } else {
    buildBand();
  }
})();
