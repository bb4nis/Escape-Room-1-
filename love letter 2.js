$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");
  var submitPassword = $("#submitPassword");
  var passwordInput = $("#passwordInput");
  var notificationPopup = $("#notificationPopup");
  var overlay = $("#overlay");
  var closePopup = $("#closePopup");

  envelope.click(function () {
    open();
  });
  
  btn_open.click(function () {
    open();
  });
  
  btn_reset.click(function () {
    close();
  });

  submitPassword.click(function () {
    checkPassword();
  });

  passwordInput.keypress(function (e) {
    if (e.which == 13) {
      checkPassword();
    }
  });

  closePopup.click(function () {
    notificationPopup.removeClass("show");
    overlay.removeClass("show");
  });

  overlay.click(function () {
    notificationPopup.removeClass("show");
    overlay.removeClass("show");
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }
  
  function close() {
    envelope.addClass("close").removeClass("open");
  }

  function checkPassword() {
    var password = passwordInput.val().trim();
    if (password === "2") {
      notificationPopup.addClass("show");
      overlay.addClass("show");
      passwordInput.val("");
    } else {
      alert("Incorrect passcode. Try again!");
    }
  }
});
