// Privacy policy and terms for /privacy/, /terms/ and their /vi/ versions. Keep both languages in step,
// and keep the facts in step with the code: analytics = GTM in nuxt.config.ts, Drive = lab/drive.js.
const UPDATED = { en: '7 December 2026', vi: '7 tháng 12 năm 2026' };
const MAIL = '<a href="mailto:metoolzy.com@gmail.com">metoolzy.com@gmail.com</a>';
const PERMS = '<a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener">myaccount.google.com/permissions</a>';
const GDATA = '<a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API Services User Data Policy</a>';

const DOCS = {
  privacy: {
    en: {
      title: 'Privacy Policy',
      description: 'What Blinky collects, what stays in your browser, and how the optional Google Drive save works.',
      intro: 'Blinky is a free 3D electronics learning site. It has no accounts of its own; signing in with Google is optional. The 3D models, the workbench and your wiring all run in your browser.',
      sections: [
        ['What stays in your browser', `<ul>
          <li>Boards, parts and wires you place on the workbench live in your browser tab only. Blinky does not send them to any server of ours.</li>
          <li>Blinky itself sets no cookies. Only if you sign in with Google, your browser's local storage keeps your name, email, photo link and the Google access token (valid for about one hour) so you stay signed in after a reload. This stays on your device; <b>Sign out</b> deletes it.</li></ul>`],
        ['Usage statistics', `<p>We use Google Tag Manager with Google Analytics to count visits and see which pages are used, so we can improve the site. Google may set cookies and receives technical data such as your IP address, browser, device type and pages viewed. We do not send your name, email, Google account or workbench to analytics. You can block this with your browser's tracking protection or an ad blocker; the site keeps working.</p>`],
        ['Google sign-in and Drive (optional)', `<ul>
          <li>If you press <b>Sign in</b> or <b>Save to Drive</b>, Google asks you to sign in and grant: your basic profile (name, email address and photo) and <code>https://www.googleapis.com/auth/drive.file</code>. The Drive permission lets Blinky create and open only the files Blinky made. Blinky cannot see, open or change any other file in your Drive.</li>
          <li>Your name, email and photo are only shown in the top bar of the page so you know which account is signed in. They are kept only in your browser (see above) and are never sent to us or to analytics.</li>
          <li>Each workbench you save is one file named <b>Blinky - &lt;your title&gt;.json</b> in your own Google Drive. It contains the title, the parts on your bench, their positions, the wires and pin settings. Nothing else.</li>
          <li>Your browser talks to Google directly. The file and your Google access token never pass through our servers. The token expires after about one hour.</li>
          <li>Blinky's use and transfer of information received from Google APIs adheres to the ${GDATA}, including the Limited Use requirements. We do not use this data for advertising, sell it, or let humans read it.</li>
          <li>To stop: choose <b>Sign out</b>, or revoke Blinky at ${PERMS}. To delete saves, use <b>Delete</b> in Saved workbenches, or delete the <b>Blinky - …</b> files in Google Drive.</li></ul>`],
        ['What our hosting sees', `<p>The site is served by Cloudflare. Like any web host, Cloudflare processes technical data such as your IP address and browser type to deliver the page and protect it from abuse.</p>`],
        ['Children', `<p>Blinky is made for students and makers and does not ask anyone for personal information. Children under 13 should use Save to Drive (which needs a Google account) only with a parent or teacher.</p>`],
        ['Changes and contact', `<p>We will update this page if anything changes; the date above shows the latest version. Questions: ${MAIL}.</p>`],
      ],
    },
    vi: {
      title: 'Chính sách quyền riêng tư',
      description: 'Blinky thu thập gì, những gì chỉ nằm trong trình duyệt của bạn, và cách tính năng lưu vào Google Drive hoạt động.',
      intro: 'Blinky là trang học điện tử 3D miễn phí. Blinky không có hệ thống tài khoản riêng; đăng nhập bằng Google là không bắt buộc. Mô hình 3D, bàn mạch và phần đi dây đều chạy trong trình duyệt của bạn.',
      sections: [
        ['Những gì chỉ nằm trong trình duyệt', `<ul>
          <li>Bo mạch, linh kiện và dây bạn đặt trên bàn mạch chỉ nằm trong tab trình duyệt. Blinky không gửi chúng về máy chủ nào của chúng tôi.</li>
          <li>Bản thân Blinky không đặt cookie. Chỉ khi bạn đăng nhập Google, local storage của trình duyệt mới lưu tên, email, link ảnh đại diện và mã truy cập Google (có hạn khoảng một giờ) để bạn không bị đăng xuất khi tải lại trang. Dữ liệu này chỉ nằm trên thiết bị của bạn; <b>Đăng xuất</b> sẽ xoá nó.</li></ul>`],
        ['Thống kê sử dụng', `<p>Chúng tôi dùng Google Tag Manager và Google Analytics để đếm lượt truy cập và xem trang nào được dùng nhiều, nhằm cải thiện trang. Google có thể đặt cookie và nhận dữ liệu kỹ thuật như địa chỉ IP, trình duyệt, loại thiết bị và các trang đã xem. Chúng tôi không gửi tên, email, tài khoản Google hay bàn mạch của bạn tới công cụ thống kê. Bạn có thể chặn bằng tính năng chống theo dõi của trình duyệt hoặc trình chặn quảng cáo; trang vẫn hoạt động bình thường.</p>`],
        ['Đăng nhập Google và Drive (không bắt buộc)', `<ul>
          <li>Khi bạn bấm <b>Đăng nhập</b> hoặc <b>Lưu vào Drive</b>, Google sẽ yêu cầu bạn đăng nhập và cấp quyền: thông tin hồ sơ cơ bản (tên, địa chỉ email và ảnh đại diện) và <code>https://www.googleapis.com/auth/drive.file</code>. Quyền Drive chỉ cho Blinky tạo và mở những file do Blinky tạo ra. Blinky không thể xem, mở hay sửa bất kỳ file nào khác trong Drive của bạn.</li>
          <li>Tên, email và ảnh đại diện chỉ được hiển thị trên thanh trên cùng của trang để bạn biết tài khoản nào đang đăng nhập. Chúng chỉ được giữ trong trình duyệt của bạn (xem ở trên) và không bao giờ được gửi cho chúng tôi hoặc công cụ thống kê.</li>
          <li>Mỗi bàn mạch bạn lưu là một file tên <b>Blinky - &lt;tên bạn đặt&gt;.json</b> trong Google Drive của chính bạn. File chứa tên bài, các linh kiện trên bàn mạch, vị trí, dây nối và cài đặt chân. Không có gì khác.</li>
          <li>Trình duyệt của bạn làm việc trực tiếp với Google. File và mã truy cập Google không bao giờ đi qua máy chủ của chúng tôi. Mã truy cập hết hạn sau khoảng một giờ.</li>
          <li>Việc Blinky sử dụng và chuyển giao thông tin nhận từ Google API tuân thủ ${GDATA}, bao gồm các yêu cầu Limited Use. Chúng tôi không dùng dữ liệu này cho quảng cáo, không bán và không để người đọc.</li>
          <li>Để ngừng: chọn <b>Đăng xuất</b>, hoặc thu hồi quyền của Blinky tại ${PERMS}. Để xoá bài đã lưu: bấm <b>Xoá</b> trong Bài đã lưu, hoặc xoá các file <b>Blinky - …</b> trong Google Drive.</li></ul>`],
        ['Bên lưu trữ trang thấy gì', `<p>Trang được phân phối qua Cloudflare. Như mọi dịch vụ lưu trữ web, Cloudflare xử lý dữ liệu kỹ thuật như địa chỉ IP và loại trình duyệt để hiển thị trang và chống lạm dụng.</p>`],
        ['Trẻ em', `<p>Blinky dành cho học sinh, sinh viên và người làm maker, và không hỏi ai thông tin cá nhân. Trẻ dưới 13 tuổi chỉ nên dùng Lưu vào Drive (cần tài khoản Google) khi có phụ huynh hoặc giáo viên.</p>`],
        ['Thay đổi và liên hệ', `<p>Chúng tôi sẽ cập nhật trang này khi có thay đổi; ngày ở trên là phiên bản mới nhất. Câu hỏi xin gửi về ${MAIL}.</p>`],
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Service',
      description: 'The terms for using Blinky, the free 3D electronics learning site and circuit simulator.',
      intro: 'By using Blinky ("the service") you agree to these terms. If you do not agree, do not use the service.',
      sections: [
        ['1. The service', `<p>Blinky lets you explore maker boards in 3D, wire circuits on a virtual workbench, take quizzes and practise soldering in your browser. It is free and needs no account. Its source code is published at <a href="https://github.com/tannht/blinky" target="_blank" rel="noopener">github.com/tannht/blinky</a>.</p>`],
        ['2. A simulation, not a lab', `<ul>
          <li>Blinky is a learning aid. Its electrical checks and simulations are simplified and can be wrong or incomplete.</li>
          <li>Before you power a real circuit, check the datasheets and the official documentation of your boards and parts. Wrong wiring can damage components or cause burns or fire.</li>
          <li>Specifications and prices shown are indicative and may be out of date.</li></ul>`],
        ['3. Your use', `<p>Use the service lawfully. Do not try to disrupt it, overload it or access it in ways it is not meant to be accessed.</p>`],
        ['4. Your saved workbenches', `<p>Workbenches you save with Save to Drive are yours and are stored in your own Google account, under Google's terms. You can revoke access and delete the file at any time. How we handle that data is described in the <a href="{privacy}">Privacy Policy</a>.</p>`],
        ['5. Trademarks', `<p>Board and chip names such as Arduino, ESP32, Raspberry Pi, STM32 and Teensy are trademarks of their owners and are used only to identify the boards. Blinky is not affiliated with or endorsed by them. The 3D models are drawn by code and are not official artwork.</p>`],
        ['6. No warranty', `<p>The service is provided "as is" and "as available", without warranties of any kind, express or implied, including accuracy, fitness for a particular purpose and uninterrupted or error-free operation.</p>`],
        ['7. Limitation of liability', `<p>To the maximum extent permitted by law, metoolzy.com is not liable for damage to hardware, loss of data, or indirect or consequential damages arising from your use of, or inability to use, the service.</p>`],
        ['8. Changes', `<p>We may change or discontinue the service, or update these terms. The date above shows the latest version. Continued use after a change means you accept the updated terms.</p>`],
        ['9. Contact', `<p>${MAIL}</p>`],
      ],
    },
    vi: {
      title: 'Điều khoản sử dụng',
      description: 'Điều khoản khi sử dụng Blinky, trang học điện tử 3D và mô phỏng mạch điện miễn phí.',
      intro: 'Khi sử dụng Blinky ("dịch vụ"), bạn đồng ý với các điều khoản này. Nếu không đồng ý, vui lòng không sử dụng dịch vụ.',
      sections: [
        ['1. Dịch vụ', `<p>Blinky cho bạn khám phá các bo mạch maker dạng 3D, đi dây trên bàn mạch ảo, làm trắc nghiệm và thực hành hàn mạch ngay trên trình duyệt. Dịch vụ miễn phí và không cần tài khoản. Mã nguồn được công bố tại <a href="https://github.com/tannht/blinky" target="_blank" rel="noopener">github.com/tannht/blinky</a>.</p>`],
        ['2. Là mô phỏng, không phải phòng thí nghiệm', `<ul>
          <li>Blinky là công cụ hỗ trợ học tập. Các phép kiểm tra điện và mô phỏng đã được đơn giản hoá và có thể sai hoặc thiếu.</li>
          <li>Trước khi cấp nguồn cho mạch thật, hãy kiểm tra datasheet và tài liệu chính hãng của bo mạch và linh kiện. Đi dây sai có thể làm hỏng linh kiện, gây bỏng hoặc cháy.</li>
          <li>Thông số và giá hiển thị chỉ mang tính tham khảo và có thể đã cũ.</li></ul>`],
        ['3. Cách bạn sử dụng', `<p>Hãy sử dụng dịch vụ đúng pháp luật. Không cố làm gián đoạn, gây quá tải hoặc truy cập dịch vụ theo cách không được thiết kế.</p>`],
        ['4. Bàn mạch bạn đã lưu', `<p>Bàn mạch bạn lưu bằng Lưu vào Drive thuộc về bạn và được lưu trong tài khoản Google của chính bạn, theo điều khoản của Google. Bạn có thể thu hồi quyền và xoá file bất cứ lúc nào. Cách chúng tôi xử lý dữ liệu này được mô tả trong <a href="{privacy}">Chính sách quyền riêng tư</a>.</p>`],
        ['5. Nhãn hiệu', `<p>Tên bo mạch và chip như Arduino, ESP32, Raspberry Pi, STM32 và Teensy là nhãn hiệu của chủ sở hữu và chỉ được dùng để gọi tên bo mạch. Blinky không liên kết với và không được các bên này bảo trợ. Mô hình 3D được vẽ bằng code, không phải hình ảnh chính thức.</p>`],
        ['6. Không bảo đảm', `<p>Dịch vụ được cung cấp "nguyên trạng" và "tuỳ khả năng sẵn có", không kèm bất kỳ bảo đảm nào, rõ ràng hay ngụ ý, bao gồm độ chính xác, sự phù hợp cho một mục đích cụ thể và việc hoạt động liên tục, không lỗi.</p>`],
        ['7. Giới hạn trách nhiệm', `<p>Trong phạm vi tối đa pháp luật cho phép, metoolzy.com không chịu trách nhiệm về hư hỏng phần cứng, mất dữ liệu, hay thiệt hại gián tiếp hoặc hệ quả phát sinh từ việc bạn sử dụng hoặc không thể sử dụng dịch vụ.</p>`],
        ['8. Thay đổi', `<p>Chúng tôi có thể thay đổi hoặc ngừng dịch vụ, hoặc cập nhật các điều khoản này. Ngày ở trên là phiên bản mới nhất. Tiếp tục sử dụng sau khi có thay đổi nghĩa là bạn chấp nhận điều khoản mới.</p>`],
        ['9. Liên hệ', `<p>${MAIL}</p>`],
      ],
    },
  },
};

export const legalPath = (doc, locale) => `${locale === 'vi' ? '/vi' : ''}/${doc}/`;

export function legalDoc(doc, locale) {
  const l = locale === 'vi' ? 'vi' : 'en';
  const d = DOCS[doc][l];
  const privacy = legalPath('privacy', l);
  return { ...d, updated: UPDATED[l], sections: d.sections.map(([h, html]) => [h, html.replaceAll('{privacy}', privacy)]) };
}
