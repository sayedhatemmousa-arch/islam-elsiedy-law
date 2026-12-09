/* القائمة على الموبايل + فورم التواصل عبر واتساب */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var form = document.getElementById('consult-form');
  if (!form) return;
  var msg = document.getElementById('form-msg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim();
    var topic = form.elements.topic.value;
    var text = form.elements.message.value.trim();

    if (!name || !phone || !text) {
      if (msg) { msg.textContent = 'من فضلك اكتب الاسم ورقم الموبايل وتفاصيل الطلب.'; }
      return;
    }

    var body = 'استشارة قانونية\n'
      + 'الاسم: ' + name + '\n'
      + 'الموبايل: ' + phone + '\n'
      + 'نوع الطلب: ' + topic + '\n'
      + 'التفاصيل: ' + text;

    var url = 'https://wa.me/201133870661?text=' + encodeURIComponent(body);
    if (msg) { msg.textContent = 'بنفتح واتساب والرسالة جاهزة…'; }
    window.open(url, '_blank', 'noopener');
  });
})();
