/**
 * Song ngữ Việt / Anh.
 *
 * Thứ tự chọn ngôn ngữ:
 *   1. ?lang=vi hoặc ?lang=en trên đường dẫn
 *   2. Lựa chọn người dùng đã bấm ở nút VI/EN
 *   3. Trình duyệt có cài tiếng Việt -> tiếng Việt (kể cả khi đang ở nước ngoài)
 *   4. Quốc gia theo IP: Việt Nam -> tiếng Việt, nước khác -> tiếng Anh
 * Không tra được IP thì giữ tiếng Việt.
 *
 * Nội dung gốc nằm trong index.html. Khi sửa câu tiếng Việt ở đó, phải sửa
 * câu tương ứng trong EN bên dưới; câu nào thiếu sẽ được báo ở console.
 */
(() => {
  const EN = {
    // Tiêu đề, mô tả trang
    'NGUYỄN TRANG Booking - Đặt vé máy bay': 'NGUYỄN TRANG Booking - Flight Tickets',
    'Nguyễn Trang Booking - Đặt vé máy bay nhanh chóng, tư vấn hành trình và hỗ trợ thủ tục trước, trong và sau chuyến bay.':
      'Nguyễn Trang Booking - Fast flight booking, itinerary advice and support before, during and after your flight.',
    'Nguyễn Trang Booking - Đặt vé máy bay': 'Nguyễn Trang Booking - Flight Tickets',

    // Menu
    'Điều hướng chính': 'Main navigation',
    'Mở menu': 'Open menu',
    'Đóng menu': 'Close menu',
    'Trang chủ': 'Home',
    'Về tôi': 'About me',
    'Dịch vụ': 'Services',
    'Câu hỏi thường gặp': 'Common questions',
    'Liên hệ': 'Contact',

    // Hero
    'Đặt vé an tâm': 'Book with confidence',
    'Đồng hành trọn hành trình': 'Supported all the way',
    'Đặt vé máy bay nội địa & quốc tế': 'Domestic & international flight tickets',
    'Tư vấn hành trình phù hợp, hỗ trợ đặt vé nhanh chóng và đồng hành cùng bạn trước, trong và sau mỗi chuyến bay.':
      'Itinerary advice that fits your needs, fast booking, and support before, during and after every flight.',
    'ĐẶT VÉ NGAY': 'BOOK NOW',
    'GỌI TƯ VẤN': 'CALL ME',
    '✓ Tư vấn tận tâm': '✓ Dedicated advice',
    '✓ Hỗ trợ nhanh chóng': '✓ Fast support',
    '✓ Nội địa & quốc tế': '✓ Domestic & international',

    // Về tôi
    'Xin chào, tôi là': "Hello, I'm",
    'Tôi đã có hơn 5 năm kinh nghiệm trong lĩnh vực bán vé máy bay, trực tiếp tư vấn và xử lý nhiều hành trình cho khách hàng. Tôi đặc biệt có kinh nghiệm với những chặng bay khó, hành trình nối chuyến, nhiều điểm đến hoặc yêu cầu lịch trình linh hoạt — những trường hợp cần tìm hiểu kỹ và xử lý cẩn thận hơn một chuyến bay thông thường.':
      'I have more than 5 years of experience selling flight tickets, personally advising customers and arranging many kinds of itineraries. I am especially experienced with difficult routes, connecting flights, multi-city trips and flexible schedules — cases that need more research and care than an ordinary flight.',
    'Không chỉ dừng lại ở việc tìm và xuất vé, tôi đồng hành cùng khách hàng trong suốt hành trình: tư vấn phương án phù hợp, hỗ trợ đổi/hủy theo điều kiện vé, hành lý, chọn chỗ, check-in và các thủ tục cần thiết. Mục tiêu của tôi là giúp bạn có một hành trình rõ ràng, thuận tiện và an tâm từ lúc bắt đầu đặt vé cho đến khi hoàn tất chuyến bay.':
      'I do more than find and issue tickets. I stay with you throughout the trip: recommending suitable options and helping with changes or cancellations under the fare rules, baggage, seat selection, check-in and other formalities. My goal is to make your trip clear, convenient and worry-free, from booking until your flight is complete.',
    'vé đã xuất': 'tickets issued',
    'năm kinh nghiệm': 'years of experience',
    'luôn hỗ trợ khi bạn cần': 'support when you need it',

    // Dịch vụ
    'Tôi có thể giúp gì cho bạn?': 'How can I help you?',
    'Từ vé máy bay nội địa đến quốc tế, mọi nhu cầu di chuyển của bạn đều được hỗ trợ tận tình.':
      'From domestic to international flights, you get attentive support for all your travel needs.',
    'Đặt vé máy bay': 'Flight booking',
    'Vé nội địa & quốc tế, đầy đủ các hãng hàng không với mức giá tốt nhất thị trường.':
      'Domestic & international tickets on all airlines at the best prices on the market.',
    'Đổi / hủy vé': 'Changes / cancellations',
    'Hỗ trợ đổi lịch, hủy vé và hoàn tiền nhanh chóng theo đúng chính sách của từng hãng.':
      "Quick help with rescheduling, cancellations and refunds, in line with each airline's policy.",
    'Tư vấn lịch trình': 'Itinerary advice',
    'Gợi ý chuyến bay, khung giờ phù hợp — tiết kiệm thời gian và chi phí cho bạn.':
      'Suggestions for the right flights and times — saving you time and money.',
    'Đặt vé nhóm / doanh nghiệp': 'Group / corporate booking',
    'Giải pháp đặt vé số lượng lớn cho công ty, đoàn du lịch hoặc sự kiện.':
      'Bulk booking solutions for companies, tour groups and events.',
    'Hành lý & chỗ ngồi': 'Baggage & seats',
    'Hành lý và chỗ ngồi': 'Baggage and seats',
    'Tư vấn hành lý ký gửi, chọn chỗ ngồi và hỗ trợ làm thủ tục online.':
      'Advice on checked baggage, seat selection and help with online check-in.',
    'Hỗ trợ 24/7': '24/7 support',
    'Luôn sẵn sàng giải đáp thắc mắc qua Zalo, điện thoại 0357597346, bất kể ngày đêm.':
      'Always ready to answer your questions on Zalo or by phone at +84 357 597 346, day or night.',

    // Liên hệ
    'Đặt vé ngay, chỉ một tin nhắn': 'Book now with a single message',
    'Chọn cách liên hệ thuận tiện nhất với bạn — mình phản hồi nhanh trong ít phút.':
      'Choose whichever contact method suits you best — I reply within minutes.',
    'Điện thoại': 'Phone',
    '0357 597 346': '+84 357 597 346',
    '035 759 7346': '+84 357 597 346',
    'Chat Zalo ngay': 'Chat on Zalo now',

    // Câu hỏi thường gặp
    'Đặt vé qua bạn có mất phí dịch vụ không?': 'Do you charge a service fee?',
    'Giá vé mình báo luôn là giá cuối cùng, đã bao gồm các khoản phí cần thiết — không phát sinh thêm chi phí ẩn.':
      'The price I quote is always the final price, with all necessary fees included — no hidden costs.',
    'Tôi cần cung cấp thông tin gì để đặt vé?': 'What information do I need to provide to book?',
    'Bạn chỉ cần gửi họ tên (theo giấy tờ tùy thân), ngày sinh, số điện thoại và hành trình mong muốn qua Zalo — mình sẽ báo giá và xử lý phần còn lại.':
      'Just send me your full name (as shown on your ID), date of birth, phone number and desired itinerary on Zalo — I will send you a quote and take care of the rest.',
    'Có thể đổi hoặc hủy vé sau khi đặt không?': 'Can I change or cancel my ticket after booking?',
    'Có. Tùy theo hạng vé và chính sách của từng hãng, mình sẽ hỗ trợ bạn đổi/hủy vé nhanh nhất có thể.':
      "Yes. Depending on your fare class and the airline's policy, I will help you change or cancel as quickly as possible.",
    'Thanh toán bằng hình thức nào?': 'How can I pay?',
    'Bạn có thể chuyển khoản ngân hàng hoặc thanh toán trực tiếp — thông tin chi tiết sẽ được gửi ngay khi chốt vé.':
      'You can pay by bank transfer or in person — I will send the details as soon as your booking is confirmed.',
    'Bao lâu thì tôi nhận được vé?': 'How soon will I receive my ticket?',
    'Ngay sau khi xác nhận thanh toán, vé điện tử (e-ticket) sẽ được gửi cho bạn qua Zalo hoặc email trong vòng vài phút.':
      'Once payment is confirmed, your e-ticket will be sent to you on Zalo or by email within a few minutes.',
    'Có hỗ trợ đặt vé cho nhóm / công ty không?': 'Do you handle group / company bookings?',
    'Có, mình nhận đặt vé số lượng lớn cho nhóm, gia đình, công ty với mức giá ưu đãi riêng.':
      'Yes, I take bulk bookings for groups, families and companies at special rates.',

    // Chân trang, bong bóng Zalo
    '© 2026 Nguyễn Trang Booking. Đồng hành cùng mọi chuyến bay.': '© 2026 Nguyễn Trang Booking. With you on every flight.',
    'Chat Zalo →': 'Chat on Zalo →',
    'Chat với chúng tôi qua Zalo': 'Chat with us on Zalo',
    'Chat Zalo với chúng tôi': 'Chat with us on Zalo',
  };

  const STORAGE_KEY = 'lang';
  const COUNTRY_KEY = 'country';
  const isLang = (value) => value === 'vi' || value === 'en';
  const normalize = (text) => text.replace(/\s+/g, ' ').trim();

  let current = 'vi';

  // Trình duyệt chặn cookie/bộ nhớ có thể báo lỗi khi truy cập storage.
  const read = (storage, key) => {
    try { return window[storage].getItem(key); } catch { return null; }
  };
  const write = (storage, key, value) => {
    try { window[storage].setItem(key, value); } catch { /* bỏ qua */ }
  };

  /** Dịch một câu tiếng Việt sang ngôn ngữ đang hiển thị. */
  const translate = (text) => (current === 'en' && EN[text]) || text;
  window.translate = translate;

  /** Gom mọi đoạn chữ và thuộc tính cần dịch, kèm nội dung gốc tiếng Việt. */
  const entries = [];
  const collect = (original, set) => {
    const key = normalize(original);
    if (!key) return;
    if (EN[key]) {
      const [lead] = original.match(/^\s*/);
      const [tail] = original.match(/\s*$/);
      entries.push(() => set(current === 'en' ? lead + EN[key] + tail : original));
    } else if (/[à-ỹđ]/i.test(key) && !/^Nguyễn Trang( Booking)?$/i.test(key)) {
      console.warn('[i18n] Chưa có bản tiếng Anh:', key);
    }
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => (node.parentElement.closest('script, style, .lang-switch')
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT),
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    collect(node.data, (value) => { node.data = value; });
  }
  ['aria-label', 'alt'].forEach((attr) => {
    document.querySelectorAll(`body [${attr}]`).forEach((el) => {
      if (el.closest('.lang-switch')) return;
      collect(el.getAttribute(attr), (value) => el.setAttribute(attr, value));
    });
  });
  collect(document.title, (value) => { document.title = value; });
  const description = document.querySelector('meta[name="description"]');
  if (description) collect(description.content, (value) => { description.content = value; });

  const buttons = document.querySelectorAll('.lang-switch [data-lang]');

  const setLang = (lang) => {
    current = lang;
    document.documentElement.lang = lang;
    entries.forEach((apply) => apply());
    buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
    document.dispatchEvent(new Event('langchange'));
  };

  let userChose = false;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      userChose = true;
      write('localStorage', STORAGE_KEY, btn.dataset.lang);
      setLang(btn.dataset.lang);
    });
  });

  /** Mã quốc gia theo IP (vd. "VN"), hoặc null nếu không tra được. */
  const fetchCountry = async () => {
    const cached = read('sessionStorage', COUNTRY_KEY);
    if (cached) return cached;
    const sources = ['https://api.country.is/', 'https://get.geojs.io/v1/ip/country.json'];
    for (const url of sources) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3000);
      try {
        const response = await fetch(url, { signal: controller.signal });
        const { country } = await response.json();
        if (response.ok && /^[A-Z]{2}$/.test(country)) {
          write('sessionStorage', COUNTRY_KEY, country);
          return country;
        }
      } catch { /* thử nguồn tiếp theo */ } finally {
        clearTimeout(timer);
      }
    }
    return null;
  };

  const init = async () => {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (isLang(fromUrl)) return setLang(fromUrl);

    const saved = read('localStorage', STORAGE_KEY);
    if (isLang(saved)) return setLang(saved);

    // Bot tìm kiếm thường có IP Mỹ: giữ tiếng Việt để Google lập chỉ mục bản gốc.
    if (/bot|crawl|spider|slurp|lighthouse|inspectiontool/i.test(navigator.userAgent)) return;

    const languages = navigator.languages || [navigator.language || ''];
    if (languages.some((l) => /^vi\b/i.test(l))) return;

    const country = await fetchCountry();
    if (country && country !== 'VN' && !userChose) setLang('en');
  };

  init();
})();
