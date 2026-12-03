import type { ProfileContent } from './profile-structure';

export const profileVi: ProfileContent = {
  navigation: 'Nội dung hồ sơ',
  navigationLabels: { overview: 'Tổng quan', 'regional-network': 'Mạng lưới', 'full-truckload': 'Vận tải', fleet: 'Đội xe', monitoring: 'Giám sát', 'shipment-process': 'Quy trình' },
  contactTitle: 'Lên phương án cho chuyến hàng tiếp theo',
  chapters: {
    overview: {
      title: 'Vận tải xuyên biên giới Trung Quốc, Việt Nam và ASEAN',
      intro: 'Công ty TNHH KLD Việt Nam chuyên vận tải đường bộ cho chuỗi cung ứng quốc tế. Công ty cung cấp dịch vụ xe nguyên chuyến và hàng ghép xuyên biên giới, nội địa, kết hợp gom hàng, thủ tục hải quan và vận tải đa phương thức.',
      facts: [['Từ cửa đến cửa, từ nhà máy đến nhà máy', 'Vận tải đường bộ là dịch vụ cốt lõi của KLD.']],
    },
    advantages: {
      title: 'Năng lực của KLD Việt Nam',
      intro: 'Giải pháp vận tải đường bộ cho đơn vị giao nhận quốc tế và nhà sản xuất.',
      facts: [
        ['Vận tải xuyên biên giới', 'Tuyến Trung Quốc – Việt Nam và các chặng đi ASEAN.'],
        ['Xe nguyên chuyến và hàng ghép', 'Điều phối xe riêng hoặc gom hàng tùy quy cách lô hàng.'],
        ['Hải quan tại cửa khẩu', 'Trực tiếp phối hợp xử lý hiện trường tại các cửa khẩu chính.'],
        ['Hàng đặc thù', 'Phương tiện có hệ thống treo khí nén và giải pháp cho hàng quá khổ.'],
        ['Đóng gói và bốc xếp', 'Chuẩn bị hàng cho hành trình xuyên biên giới.'],
        ['Theo dõi lô hàng', 'Định vị GPS và giám sát bằng camera trên xe.'],
      ],
    },
    'regional-network': {
      title: 'Mạng lưới vận tải khu vực',
      intro: 'Kết nối đường bộ từ Trung Quốc đại lục và Hồng Kông qua Việt Nam đến Lào, Thái Lan, Campuchia, Malaysia và Singapore.',
      facts: [
        ['Điểm đến và đầu mối', 'Trùng Khánh, Thượng Hải, Hà Nội, Viêng Chăn, Bangkok, TP. Hồ Chí Minh, Phnom Penh, Penang, Singapore và Hồng Kông.'],
        ['Cửa khẩu', 'Bằng Tường / Hữu Nghị. Sơ đồ gốc cũng đánh dấu Ma Cao bằng dấu sao.'],
        ['Nội dung sơ đồ', 'Tuyến minh họa, điểm đến, đầu mối vận tải, cửa khẩu và kho hàng.'],
      ],
    },
    'border-network': {
      title: 'Mạng lưới làm thủ tục hải quan tại cửa khẩu',
      intro: 'Làm thủ tục hải quan và xử lý hiện trường tại các cặp cửa khẩu trong hồ sơ năng lực.',
      facts: [
        ['Trung Quốc đại lục / Hồng Kông', 'Phúc Điền (Futian).'],
        ['Trung Quốc đại lục / Ma Cao', 'Chu Hải (Zhuhai).'],
        ['Việt Nam / Trung Quốc', 'Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma, Cốc Nam, Kim Thành, Thanh Thủy, Trà Lĩnh và Tà Lùng.'],
        ['Việt Nam / Lào', 'Cầu Treo, Cha Lo và Lao Bảo.'],
        ['Lào / Thái Lan', 'Savannakhet và Thakhek.'],
        ['Thái Lan / Malaysia', 'Sadao / Bukit Kayu Hitam.'],
        ['Malaysia / Singapore', 'Tuas / Tanjung Kupang.'],
        ['Việt Nam / Campuchia', 'Mộc Bài và Bình Hiệp.'],
      ],
    },
    'full-truckload': {
      title: 'FTL — Vận tải nguyên chuyến',
      intro: 'Dùng xe riêng từ nhà máy đến nhà máy cho lô hàng khối lượng lớn. Số khâu gom hàng ít hơn, thuận tiện lập lịch và kiểm soát chuyến.',
      steps: ['Lấy hàng tại nhà máy', 'Xe ở đầu lấy hàng', 'Làm thủ tục tại biên giới', 'Chuyển tải hoặc nâng hạ nếu cần', 'Xe ở đầu giao hàng', 'Giao hàng cuối chặng'],
    },
    consolidation: {
      title: 'LTL — Gom hàng xuyên biên giới',
      intro: 'Kho gom kết nối các lô hàng có khối lượng khác nhau trước khi phân phối theo tuyến.',
      facts: [
        ['Hoa Đông · Kho Tô Châu', 'Thu gom từ Côn Sơn, Tô Châu, Vô Tích và Thượng Hải.'],
        ['Hoa Nam · Kho Đông Hoản', 'Thu gom từ Đông Hoản, Thâm Quyến, Huệ Châu và Phúc Kiến.'],
        ['Miền Tây Trung Quốc · Kho Trùng Khánh', 'Thu gom từ Trùng Khánh và Thành Đô.'],
        ['Hồng Kông · Kho Hồng Kông', 'Thu gom nội vùng.'],
      ],
      steps: ['Kho gom hàng', 'Khu thương mại tự do Phúc Điền (IFTZ)', 'Bằng Tường', 'Việt Nam', 'Phân phối tại Việt Nam, Thái Lan, Malaysia và Singapore'],
    },
    'field-operations': {
      title: 'Vận hành tại cửa khẩu Trung Quốc – Việt Nam',
      intro: 'Hỗ trợ hiện trường tại các cửa khẩu chính trên tuyến Trung Quốc – Việt Nam.',
      facts: [
        ['Móng Cái / Đông Hưng', 'Làm thủ tục hải quan và xử lý hiện trường tại cửa khẩu.'],
        ['Hữu Nghị / Bằng Tường và Tân Thanh', 'Hỗ trợ điều phối tại cửa khẩu.'],
        ['Các cửa khẩu vận hành trực tiếp khác', 'Chi Ma, Cốc Nam, Kim Thành, Thanh Thủy, Trà Lĩnh và Tà Lùng.'],
      ],
    },
    fleet: {
      title: 'Đội xe và thiết bị',
      intro: 'Phương tiện vận tải đường bộ và thiết bị phục vụ giao nhận qua biên giới.',
      facts: [['Xe tải chở hàng', '30'], ['Đầu kéo container', '38'], ['Xe sàn', '4'], ['Rơ moóc sàn thấp', '2'], ['Xe thành cao', '2'], ['Xe nâng', '4'], ['Container sẵn sàng tại cửa khẩu', '30']],
      note: 'Số liệu theo hồ sơ ngày 19/09/2026. Container được chuẩn bị để xếp hàng tại cửa khẩu. Liên hệ bộ phận kinh doanh để xác nhận tình trạng phương tiện hiện tại.',
    },
    'project-cargo': {
      title: 'Hàng dự án, hàng quá khổ và quá tải',
      intro: 'Lập phương án vận chuyển máy móc công nghiệp, thiết bị nhà máy và các kiện cần xử lý đặc biệt.',
      steps: ['Khảo sát tuyến', 'Lập phương án vận chuyển', 'Phối hợp giấy phép và cửa khẩu', 'Chọn thiết bị', 'Xếp hàng', 'Vận chuyển qua biên giới', 'Giao hàng'],
    },
    warehousing: {
      title: 'Kho bãi và phân phối',
      intro: 'Gom hàng, bốc xếp và chuẩn bị hàng theo từng chặng vận chuyển.',
      facts: [
        ['Điểm gom và kho hàng', 'Thượng Hải, Thâm Quyến và Trùng Khánh tại Trung Quốc đại lục, cùng Hồng Kông, Bắc Ninh, Ayutthaya và Penang.'],
        ['Xử lý hàng hóa', 'Bốc dỡ, sử dụng xe nâng, gom hàng lẻ và tập kết.'],
        ['Lưu kho, phân phối và đóng gói', 'Đóng gói, chằng buộc và chuẩn bị theo quy cách và yêu cầu bốc xếp của hàng.'],
      ],
      note: 'Diện tích kho và vật liệu đóng gói được bố trí theo từng lô hàng.',
    },
    multimodal: {
      title: 'Hải quan và điều phối vận tải đa phương thức',
      intro: 'Kết hợp xử lý hiện trường tại các cửa khẩu được chọn với chứng từ hải quan và phương án vận chuyển.',
      facts: [['Phương án kết hợp', 'Đường bộ – hàng không, đường bộ – đường biển và đường bộ – đường sắt.']],
      steps: ['Nhà máy hoặc điểm lấy hàng', 'Hải quan và xử lý tại hiện trường', 'Phương thức vận tải chính', 'Thông quan đầu đến', 'Giao hàng cuối chặng'],
      note: 'Công việc hiện trường tùy theo phương thức và tuyến đã chọn.',
    },
    monitoring: {
      title: 'Công nghệ theo dõi lô hàng',
      intro: 'Định vị và giám sát bằng camera hỗ trợ cập nhật tiến độ vận chuyển.',
      facts: [['Định vị GPS', 'Theo dõi vị trí và lộ trình phương tiện.'], ['Camera trên xe', 'Xem video trực tiếp từ camera phương tiện.'], ['Cập nhật lô hàng', 'Thông báo và xác nhận trạng thái vận chuyển.']],
      note: 'Cần xác nhận nền tảng giám sát hiện tại và phạm vi triển khai.',
    },
    safety: {
      title: 'An toàn và an ninh',
      intro: 'Giám sát phương tiện và kho hỗ trợ kiểm soát hàng hóa trong hành trình.',
      facts: [['Camera phương tiện', 'Quan sát cabin, mặt đường và khu vực hàng.'], ['Kiểm soát container', 'Khóa, niêm phong và cảnh báo mở cửa.'], ['Camera kho', 'Giám sát 24/7.']],
      note: 'Phạm vi giám sát và cấu hình thiết bị được xác nhận theo từng chuyến.',
    },
    industries: {
      title: 'Khách hàng và ngành phục vụ',
      intro: 'Hỗ trợ các chuyến xuyên biên giới định kỳ và các lô có yêu cầu vận tải riêng theo dự án.',
      facts: [
        ['Nhà sản xuất', 'Điện tử và công nghệ cao, ô tô, sản xuất công nghiệp, máy móc và thiết bị sản xuất.'],
        ['Logistics và thương mại', 'Đơn vị giao nhận quốc tế, nhà cung cấp 3PL và 4PL, bán lẻ và hàng tiêu dùng, chuỗi cung ứng dự án công nghiệp.'],
      ],
    },
    'shipment-process': {
      title: 'Quy trình điều phối lô hàng',
      intro: 'Từ lập phương án tuyến đến xác nhận giao hàng.',
      steps: ['Tiếp nhận yêu cầu', 'Phân tích tuyến và chi phí', 'Bố trí xe', 'Lấy hàng', 'Hải quan xuất khẩu', 'Xử lý tại cửa khẩu', 'Hải quan nhập khẩu', 'Vận tải qua biên giới', 'Giao hàng cuối chặng', 'Xác nhận giao hàng (POD) và hoàn tất'],
      note: 'Trình tự thực hiện thay đổi theo tuyến và yêu cầu hải quan.',
    },
    packing: {
      title: 'Đóng gói và bốc xếp',
      intro: 'Chuẩn bị thiết bị, máy móc và hàng thông thường để vận chuyển an toàn qua biên giới.',
      steps: ['Đánh giá hàng hóa', 'Lập phương án và chọn vật liệu đóng gói', 'Xếp và chằng buộc', 'Vận tải qua cửa khẩu'],
      note: 'Phương án đóng gói, xếp hàng và chằng buộc căn cứ vào kích thước, yêu cầu bốc xếp và tuyến vận chuyển.',
    },
  },
};
