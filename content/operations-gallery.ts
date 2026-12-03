const operationImages = {
  cover: { file: 'cross-border-cover', width: 1240, height: 692 },
  gateway: { file: 'huu-nghi-gateway', width: 1240, height: 697 },
  border: { file: 'border-operations', width: 1240, height: 930 },
  lifting: { file: 'container-lifting', width: 698, height: 930 },
  fleet: { file: 'trucking-fleet', width: 1240, height: 930 },
  tractor: { file: 'kld-tractor', width: 1062, height: 787 },
  oversized: { file: 'oversized-machinery', width: 1240, height: 930 },
  heavy: { file: 'heavy-equipment', width: 578, height: 341 },
  warehouse: { file: 'cargo-warehouse', width: 1240, height: 827 },
  monitoring: { file: 'fleet-monitoring', width: 1240, height: 639 },
  security: { file: 'transport-security', width: 1024, height: 576 },
  dispatch: { file: 'loading-and-dispatch', width: 1024, height: 576 },
} as const;

export type Operation = keyof typeof operationImages;
export const operationPhoto = operationImages;
export const profileOperations: Operation[] = [
  'cover', 'gateway', 'fleet', 'border', 'lifting', 'tractor',
  'oversized', 'heavy', 'warehouse', 'monitoring', 'security', 'dispatch',
];
export const homeOperations: Operation[] = ['border', 'oversized', 'warehouse'];

export const operationsGallery = {
  en: {
    title: 'KLD operations',
    descriptions: {
      cover: { title: 'Cross-border trucking', description: 'Cover illustration from the KLD company profile showing the China–Vietnam–ASEAN corridor.', alt: 'KLD company profile cover with container trucks and a regional map' },
      gateway: { title: 'Huu Nghi border gate', description: 'Illustration from the company profile of road freight crossing between China and Vietnam.', alt: 'Illustration of KLD container trucks passing through Huu Nghi border gate' },
      border: { title: 'Border operations', description: 'Cross-border container transport and coordination at the China–Vietnam border.', alt: 'KLD tractor and container trailer at a cargo handling area' },
      lifting: { title: 'Container handling', description: 'Container lifting and transfer at a freight handling area.', alt: 'Container being lifted behind a KLD tractor' },
      fleet: { title: 'Dedicated road freight', description: 'Dedicated truckload transport for factory pickups and scheduled deliveries.', alt: 'Freight trucks lined up in a vehicle yard' },
      tractor: { title: 'Fleet and equipment', description: 'Tractors, container trailers and specialist equipment selected for each shipment.', alt: 'KLD tractor attached to a flatbed trailer' },
      oversized: { title: 'Project and oversized cargo', description: 'Transport planning and specialist loading for industrial machinery and complex cargo.', alt: 'Industrial machinery secured on a multi-axle transport trailer' },
      heavy: { title: 'Heavy equipment transport', description: 'Industrial equipment mounted on a specialist multi-axle trailer.', alt: 'Large industrial equipment on a green multi-axle trailer' },
      warehouse: { title: 'Warehousing and consolidation', description: 'Cargo storage, handling and consolidation before onward distribution.', alt: 'Packed cargo on warehouse racks with a forklift in the aisle' },
      monitoring: { title: 'Vehicle monitoring', description: 'Fleet monitoring interface. Vehicle identifiers and live location data are obscured.', alt: 'Fleet monitoring screen with identifying information covered' },
      security: { title: 'Transport safety', description: 'Image from the safety and security section of the KLD company profile.', alt: 'Transport staff and vehicles with faces and license plates covered' },
      dispatch: { title: 'Loading and dispatch', description: 'Cargo staging and vehicle preparation before the next leg of transport.', alt: 'KLD freight trucks parked by a covered loading area' },
    },
  },
  vi: {
    title: 'Hình ảnh hoạt động',
    descriptions: {
      cover: { title: 'Vận tải xuyên biên giới', description: 'Ảnh bìa hồ sơ KLD minh họa hành lang vận tải Trung Quốc – Việt Nam – ASEAN.', alt: 'Ảnh bìa KLD với xe container và bản đồ khu vực' },
      gateway: { title: 'Cửa khẩu Hữu Nghị', description: 'Hình minh họa trong hồ sơ KLD về vận tải đường bộ qua cửa khẩu Trung Quốc – Việt Nam.', alt: 'Hình minh họa xe container KLD qua cửa khẩu Hữu Nghị' },
      border: { title: 'Vận hành tại cửa khẩu', description: 'Vận chuyển container và phối hợp giao nhận trên tuyến Trung Quốc – Việt Nam.', alt: 'Xe đầu kéo KLD chở container tại khu vực giao nhận hàng' },
      lifting: { title: 'Nâng hạ container', description: 'Nâng hạ và chuyển container tại khu vực giao nhận hàng.', alt: 'Container được nâng phía sau đầu kéo KLD' },
      fleet: { title: 'Vận tải nguyên chuyến', description: 'Điều phối xe nguyên chuyến theo lịch lấy hàng tại nhà máy và lịch giao đã thống nhất.', alt: 'Dãy xe tải đỗ tại bãi phương tiện' },
      tractor: { title: 'Đội xe và thiết bị', description: 'Lựa chọn đầu kéo, rơ moóc và thiết bị phù hợp với quy cách từng lô hàng.', alt: 'Đầu kéo KLD nối với rơ moóc sàn' },
      oversized: { title: 'Hàng dự án và hàng quá khổ', description: 'Lên phương án vận chuyển và bốc xếp cho máy móc công nghiệp, thiết bị kích thước lớn.', alt: 'Máy móc công nghiệp được chằng buộc trên rơ moóc nhiều trục' },
      heavy: { title: 'Vận chuyển thiết bị nặng', description: 'Thiết bị công nghiệp được bố trí trên rơ moóc chuyên dụng nhiều trục.', alt: 'Thiết bị công nghiệp lớn trên rơ moóc nhiều trục màu xanh' },
      warehouse: { title: 'Kho bãi và gom hàng', description: 'Lưu kho, xử lý và gom hàng trước khi chuyển sang chặng phân phối tiếp theo.', alt: 'Hàng đóng kiện trên kệ kho và xe nâng trong lối đi' },
      monitoring: { title: 'Giám sát phương tiện', description: 'Giao diện giám sát đội xe đã che thông tin nhận dạng phương tiện và dữ liệu vị trí.', alt: 'Màn hình giám sát phương tiện đã che thông tin nhận dạng' },
      security: { title: 'An toàn vận tải', description: 'Hình ảnh trong phần an toàn và an ninh của hồ sơ KLD.', alt: 'Nhân sự và phương tiện tại hiện trường, khuôn mặt và biển số đã được che' },
      dispatch: { title: 'Tập kết và xuất hàng', description: 'Chuẩn bị hàng và phương tiện tại điểm tập kết trước khi xuất phát.', alt: 'Xe tải KLD đỗ cạnh khu vực bốc xếp có mái che' },
    },
  },
  zh: {
    title: '运营实景',
    descriptions: {
      cover: { title: '跨境公路运输', description: 'KLD 公司介绍封面，展示中国、越南与东盟之间的运输走廊。', alt: '带有集装箱卡车和区域地图的 KLD 公司介绍封面' },
      gateway: { title: '友谊口岸', description: '公司介绍中的中越公路货运过境示意图。', alt: 'KLD 集装箱卡车通过友谊口岸的示意图' },
      border: { title: '口岸运营', description: '在中越口岸协调集装箱运输及货物交接。', alt: '货物交接区内的 KLD 集装箱牵引车' },
      lifting: { title: '集装箱装卸', description: '在货物交接区域进行集装箱装卸与转运。', alt: '在 KLD 牵引车后方吊装的集装箱' },
      fleet: { title: '整车运输', description: '按工厂提货和交付计划安排整车运输。', alt: '停放在车辆场地内的一排货车' },
      tractor: { title: '车队与设备', description: '根据货物规格选配牵引车、挂车和专用设备。', alt: '连接平板挂车的 KLD 牵引车' },
      oversized: { title: '项目与超限货物', description: '为工业机械及复杂货物规划线路和装卸方案。', alt: '固定在多轴挂车上的工业机械' },
      heavy: { title: '重型设备运输', description: '使用专用多轴挂车运输工业设备。', alt: '装载在绿色多轴挂车上的大型工业设备' },
      warehouse: { title: '仓储与集货', description: '在后续配送前完成仓储、货物操作和集货。', alt: '摆放包装货物的仓库货架与巷道中的叉车' },
      monitoring: { title: '车辆监控', description: '车队监控界面，已遮盖车辆识别信息及定位数据。', alt: '隐去识别信息的车辆监控界面' },
      security: { title: '运输安全', description: '图片源自 KLD 公司介绍的安全管理部分。', alt: '已遮盖面部及车牌的现场人员与车辆' },
      dispatch: { title: '装车与发运', description: '为下一段运输准备货物并调配车辆。', alt: '停在带顶棚装卸区旁的 KLD 货车' },
    },
  },
};
