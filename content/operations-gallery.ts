const operationImages = {
  border: { file: 'border-operations', width: 1240, height: 930 },
  fleet: { file: 'trucking-fleet', width: 1240, height: 930 },
  tractor: { file: 'kld-tractor', width: 1062, height: 787 },
  oversized: { file: 'oversized-machinery', width: 1240, height: 930 },
  warehouse: { file: 'cargo-warehouse', width: 1240, height: 827 },
  dispatch: { file: 'loading-and-dispatch', width: 1024, height: 576 },
} as const;

export type Operation = keyof typeof operationImages;
export const operationPhoto = operationImages;
export const profileOperations: Operation[] = ['border', 'fleet', 'oversized', 'warehouse', 'tractor', 'dispatch'];
export const homeOperations: Operation[] = ['border', 'oversized', 'warehouse'];

export const operationsGallery = {
  en: {
    title: 'KLD operations',
    descriptions: {
      border: { title: 'Border operations', description: 'Cross-border container transport and coordination at the China–Vietnam border.', alt: 'KLD tractor and container trailer at a cargo handling area' },
      fleet: { title: 'Dedicated road freight', description: 'Dedicated truckload transport for factory pickups and scheduled deliveries.', alt: 'Freight trucks lined up in a vehicle yard' },
      tractor: { title: 'Fleet and equipment', description: 'Tractors, container trailers and specialist equipment selected for each shipment.', alt: 'KLD tractor attached to a flatbed trailer' },
      oversized: { title: 'Project and oversized cargo', description: 'Transport planning and specialist loading for industrial machinery and complex cargo.', alt: 'Industrial machinery secured on a multi-axle transport trailer' },
      warehouse: { title: 'Warehousing and consolidation', description: 'Cargo storage, handling and consolidation before onward distribution.', alt: 'Packed cargo on warehouse racks with a forklift in the aisle' },
      dispatch: { title: 'Loading and dispatch', description: 'Cargo staging and vehicle preparation before the next leg of transport.', alt: 'KLD freight trucks parked by a covered loading area' },
    },
  },
  vi: {
    title: 'Hình ảnh hoạt động',
    descriptions: {
      border: { title: 'Vận hành tại cửa khẩu', description: 'Vận chuyển container và phối hợp giao nhận trên tuyến Trung Quốc – Việt Nam.', alt: 'Xe đầu kéo KLD chở container tại khu vực giao nhận hàng' },
      fleet: { title: 'Vận tải nguyên chuyến', description: 'Điều phối xe nguyên chuyến theo lịch lấy hàng tại nhà máy và lịch giao đã thống nhất.', alt: 'Dãy xe tải đỗ tại bãi phương tiện' },
      tractor: { title: 'Đội xe và thiết bị', description: 'Lựa chọn đầu kéo, rơ moóc và thiết bị phù hợp với quy cách từng lô hàng.', alt: 'Đầu kéo KLD nối với rơ moóc sàn' },
      oversized: { title: 'Hàng dự án và hàng quá khổ', description: 'Lên phương án vận chuyển và bốc xếp cho máy móc công nghiệp, thiết bị kích thước lớn.', alt: 'Máy móc công nghiệp được chằng buộc trên rơ moóc nhiều trục' },
      warehouse: { title: 'Kho bãi và gom hàng', description: 'Lưu kho, xử lý và gom hàng trước khi chuyển sang chặng phân phối tiếp theo.', alt: 'Hàng đóng kiện trên kệ kho và xe nâng trong lối đi' },
      dispatch: { title: 'Tập kết và xuất hàng', description: 'Chuẩn bị hàng và phương tiện tại điểm tập kết trước khi xuất phát.', alt: 'Xe tải KLD đỗ cạnh khu vực bốc xếp có mái che' },
    },
  },
  zh: {
    title: '运营实景',
    descriptions: {
      border: { title: '口岸运营', description: '在中越口岸协调集装箱运输及货物交接。', alt: '货物交接区内的 KLD 集装箱牵引车' },
      fleet: { title: '整车运输', description: '按工厂提货和交付计划安排整车运输。', alt: '停放在车辆场地内的一排货车' },
      tractor: { title: '车队与设备', description: '根据货物规格选配牵引车、挂车和专用设备。', alt: '连接平板挂车的 KLD 牵引车' },
      oversized: { title: '项目与超限货物', description: '为工业机械及复杂货物规划线路和装卸方案。', alt: '固定在多轴挂车上的工业机械' },
      warehouse: { title: '仓储与集货', description: '在后续配送前完成仓储、货物操作和集货。', alt: '摆放包装货物的仓库货架与巷道中的叉车' },
      dispatch: { title: '装车与发运', description: '为下一段运输准备货物并调配车辆。', alt: '停在带顶棚装卸区旁的 KLD 货车' },
    },
  },
};
