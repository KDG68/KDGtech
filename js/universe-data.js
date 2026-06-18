/* ==========================================================================
   KDG TECH UNIVERSE - CANVAS DATA MODEL
   ========================================================================== */

(function() {
  const sectors = {
    ai: { name: "AI Intelligence", color: "#22d3ee", colorRgb: "34, 211, 238" },
    automation: { name: "Automation Hub", color: "#7c3aed", colorRgb: "124, 58, 237" },
    marketing: { name: "Marketing Network", color: "#ec4899", colorRgb: "236, 72, 153" },
    data: { name: "Data System", color: "#34d399", colorRgb: "52, 211, 153" },
    developer: { name: "Developer Lab", color: "#3b82f6", colorRgb: "59, 130, 246" },
    business: { name: "Business Operations", color: "#8b5cf6", colorRgb: "139, 92, 246" }
  };

  const IconRegistry = {
    // Core (KDG Monogram)
    "kdg-core": `<polygon points="16,1 31,9 31,23 16,31 1,23 1,9" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><path d="M7,9 L7,23 M7,16 L12,10 M7,16 L12,22" stroke="currentColor" stroke-width="2" /><path d="M16,9 L16,23 M16,9 C21,9 23,12 23,16 C23,20 21,23 16,23" stroke="currentColor" stroke-width="2" /><path d="M25,12 C25,11 21,9 16,9 C11,9 10,12 10,16 C10,20 12,23 16,23 C21,23 25,21 25,18 L19,18" stroke="currentColor" stroke-width="2" opacity="0.9" /><circle cx="16" cy="16" r="2" fill="#ffffff" />`,

    // AI
    "brain-circuit": `<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-3.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2zM14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-3.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2z"/>`,
    "wand-sparkles": `<path d="m21.6 3-1.8 1.8"/><path d="M14 7l2 2"/><path d="M5 16l-3 3 3 3 3-3-3-3z"/><path d="M19 14l3 3-3 3-3-3 3-3z"/><path d="M11 3l1.5 2.5L15 7l-2.5 1.5L11 11 9.5 8.5 7 7l2.5-1.5L11 3z"/>`,
    "messages-square": `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 7h8"/><path d="M8 11h5"/>`,
    "terminal-square": `<rect x="3" y="3" width="18" height="18" rx="2"/><polyline points="8 10 11 13 8 16"/><line x1="13" y1="16" x2="16" y2="16"/>`,
    "chart-no-axes-combined": `<path d="M12 20v-8M17 20V8M7 20v-4M2 20h20"/>`,

    // Automation
    "workflow": `<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a2 2 0 0 0 2 2h1M18 9v3a2 2 0 0 1-2 2h-1"/>`,
    "mail-cog": `<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9"/><polyline points="22,6 12,13 2,6"/><circle cx="19" cy="19" r="2"/><path d="M19 16v1M19 21v1M17.5 18.5l.8.5M20.5 19.5l.8.5M17.5 19.5l.8-.5M20.5 18.5l.8-.5"/>`,
    "file-chart-column": `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="8" y2="17"/><line x1="12" y1="9" x2="12" y2="17"/><line x1="16" y1="15" x2="16" y2="17"/>`,
    "calendar-clock": `<path d="M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h7M16 2v4M8 2v4M3 10h18"/><circle cx="18" cy="18" r="4"/><polyline points="18 16.5 18 18 19.5 18.8"/>`,

    // Marketing
    "megaphone": `<path d="m3 11 18-5v12L3 13v-2zM11.6 16.8 14 21h-4l-1.5-4.2"/>`,
    "user-round-plus": `<circle cx="10" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0M19 10h4M21 8v4"/>`,
    "chart-column-increasing": `<path d="M13 20v-6M18 20V8M8 20v-3M3 20v-1M2 20h20"/>`,

    // Data
    "database": `<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>`,
    "filter": `<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>`,
    "scan-search": `<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/><line x1="16" y1="16" x2="14.5" y2="14.5"/>`,

    // Developer
    "code-2": `<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/>`,
    "webhook": `<circle cx="12" cy="12" r="3"/><path d="M12 9V3M12 15v6M9 12H3M15 12h6M19.5 4.5l-3 3M4.5 19.5l3-3M4.5 4.5l3 3M19.5 19.5l-3-3"/>`,
    "test-tube": `<path d="M21 7 7 21a2.82 2.82 0 0 1-4-4L17 3zM16 2l6 6M12 16l4-4M10 11l3-3"/>`,
    "shield-check": `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 11 11 13 15 9"/>`,

    // Business
    "briefcase-business": `<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
    "users-round": `<circle cx="10" cy="7" r="4"/><path d="M10 11c-2.2 0-9 1.1-9 3.4V16h18v-1.6c0-2.3-6.8-3.4-9-3.4z"/><circle cx="18" cy="9" r="3"/><path d="M18 12c-1.5 0-5 .7-5 2.2V16h10v-1.8c0-1.5-3.5-2.2-5-2.2z"/>`,
    "kanban-square": `<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>`,

    // Utility
    "search": `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>`,
    "shopping-cart": `<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>`,
    "heart": `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>`,
    "columns-3": `<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>`,
    "life-buoy": `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>`,

    // Fallback
    "circle-help": `<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>`
  };

  const universeObjects = [
    // --------------------------------------------------------------------------
    // CENTRAL CORE
    // --------------------------------------------------------------------------
    {
      id: "sz-core",
      type: "core",
      title: "KDG Core",
      desc: "Hạt nhân điều phối vũ trụ công nghệ KDG. Click để mở Command Center quản lý bộ lọc nhanh, danh mục, và lịch sử sử dụng hệ thống.",
      x: 1000,
      y: 1000,
      radius: 64,
      color: "#f8fafc",
      action: "command-center",
      icon: "kdg-core"
    },

    // --------------------------------------------------------------------------
    // SECTORS (MAIN CATEGORY HUBS)
    // --------------------------------------------------------------------------
    {
      id: "sector-ai",
      type: "sector",
      sector: "ai",
      title: "AI Intelligence",
      desc: "Hệ sinh thái ứng dụng Trí tuệ Nhân tạo thông minh. Click để tiếp cận các module AI và vệ tinh tính năng.",
      x: 1000,
      y: 400,
      radius: 46,
      color: "#22d3ee",
      action: "focus-sector",
      icon: "brain-circuit"
    },
    {
      id: "sector-automation",
      type: "sector",
      sector: "automation",
      title: "Automation Hub",
      desc: "Hệ thống tự động hóa quy trình nghiệp vụ chuyên nghiệp. Click để thiết lập các workflow và kết nối dữ liệu tự động.",
      x: 1520,
      y: 700,
      radius: 46,
      color: "#7c3aed",
      action: "focus-sector",
      icon: "workflow"
    },
    {
      id: "sector-marketing",
      type: "sector",
      sector: "marketing",
      title: "Marketing Network",
      desc: "Mạng lưới kết nối chiến dịch truyền thông quảng cáo. Click để tối ưu hóa Leads và theo dõi hiệu suất tiếp thị.",
      x: 1520,
      y: 1300,
      radius: 46,
      color: "#ec4899",
      action: "focus-sector",
      icon: "megaphone"
    },
    {
      id: "sector-data",
      type: "sector",
      sector: "data",
      title: "Data System",
      desc: "Trạm điều phối, cào dữ liệu và chuẩn hóa thông tin doanh nghiệp. Click để kích hoạt quy trình trích xuất và lọc nhiễu.",
      x: 1000,
      y: 1600,
      radius: 46,
      color: "#34d399",
      action: "focus-sector",
      icon: "database"
    },
    {
      id: "sector-developer",
      type: "sector",
      sector: "developer",
      title: "Developer Lab",
      desc: "Trung tâm phát triển và tối ưu mã nguồn. Click để tiếp cận các trạm giả lập API, Unit Test và quét bảo mật.",
      x: 480,
      y: 1300,
      radius: 46,
      color: "#3b82f6",
      action: "focus-sector",
      icon: "code-2"
    },
    {
      id: "sector-business",
      type: "sector",
      sector: "business",
      title: "Business Operations",
      desc: "Số hóa quy trình văn phòng, CRM và quản trị dự án. Click để vận hành các trạm Kanban, tạo hóa đơn tự động.",
      x: 480,
      y: 700,
      radius: 46,
      color: "#8b5cf6",
      action: "focus-sector",
      icon: "briefcase-business"
    },

    // --------------------------------------------------------------------------
    // SATELLITES (INTERACTIVE FUNCTIONAL NODES)
    // --------------------------------------------------------------------------
    // 1. AI Satellites
    {
      id: "sat-ai-content",
      type: "satellite",
      sector: "ai",
      title: "AI Content Creator",
      desc: "Vệ tinh tạo văn bản, tiêu đề quảng cáo thông minh dựa trên LLM. Viết thử tiêu đề quảng cáo tức thì ngay tại đây.",
      x: 1000,
      y: 250,
      radius: 22,
      color: "#22d3ee",
      action: "demo-panel",
      demoType: "ai-content",
      relatedProducts: ["synthetix-chatbot", "aetherai-code"],
      icon: "wand-sparkles"
    },
    {
      id: "sat-ai-chatbot",
      type: "satellite",
      sector: "ai",
      title: "AI Chatbot Agent",
      desc: "Trạm tương tác trực tiếp với khách hàng của Synthetix. Thử nghiệm trò chuyện thời gian thực với AI Agent.",
      x: 1150,
      y: 400,
      radius: 22,
      color: "#22d3ee",
      action: "demo-panel",
      demoType: "ai-chatbot",
      relatedProducts: ["synthetix-chatbot"],
      icon: "messages-square"
    },
    {
      id: "sat-ai-coding",
      type: "satellite",
      sector: "ai",
      title: "AI Code Optimizer",
      desc: "Trợ lý lập trình AI. Nhập một đoạn code JS cũ để AI tối ưu hóa sang phiên bản mới ngắn gọn và mượt hơn.",
      x: 850,
      y: 400,
      radius: 22,
      color: "#22d3ee",
      action: "demo-panel",
      demoType: "ai-coding",
      relatedProducts: ["aetherai-code"],
      icon: "terminal-square"
    },
    {
      id: "sat-ai-analytics",
      type: "satellite",
      sector: "ai",
      title: "AI Predictive Analytics",
      desc: "Trạm phân tích và vẽ biểu đồ dự toán. Click để chạy mô hình AI mô phỏng dữ liệu tăng trưởng kinh doanh.",
      x: 1000,
      y: 550,
      radius: 22,
      color: "#22d3ee",
      action: "demo-panel",
      demoType: "ai-analytics",
      relatedProducts: ["insightful-analytics"],
      icon: "chart-no-axes-combined"
    },

    // 2. Automation Satellites
    {
      id: "sat-auto-email",
      type: "satellite",
      sector: "automation",
      title: "Email Automation Stream",
      desc: "Bộ xử lý email phễu tự động. Chạy giả lập gửi email chào mừng dựa trên dữ liệu Lead mới thu thập được.",
      x: 1520,
      y: 550,
      radius: 22,
      color: "#7c3aed",
      action: "demo-panel",
      demoType: "auto-email",
      relatedProducts: ["chronos-automator"],
      icon: "mail-cog"
    },
    {
      id: "sat-auto-social",
      type: "satellite",
      sector: "automation",
      title: "Social Scheduler Dispatcher",
      desc: "Trạm lập lịch và phân phối bài đăng MXH tự động. Chọn nền tảng để giả lập luồng đăng bài tức thì.",
      x: 1670,
      y: 700,
      radius: 22,
      color: "#7c3aed",
      action: "demo-panel",
      demoType: "auto-social",
      relatedProducts: ["omnipost-social"],
      icon: "calendar-clock"
    },
    {
      id: "sat-auto-report",
      type: "satellite",
      sector: "automation",
      title: "Automated Report Generator",
      desc: "Trạm tự động hóa tổng hợp báo cáo. Click để chạy quy trình phân tích và trích xuất bảng báo cáo mẫu.",
      x: 1370,
      y: 700,
      radius: 22,
      color: "#7c3aed",
      action: "demo-panel",
      demoType: "auto-report",
      relatedProducts: ["chronos-automator", "insightful-analytics"],
      icon: "file-chart-column"
    },

    // 3. Marketing Satellites
    {
      id: "sat-mkt-lead",
      type: "satellite",
      sector: "marketing",
      title: "Lead Generation Pipeline",
      desc: "Mô phỏng phễu thu thập thông tin khách hàng tiềm năng. Click để kích hoạt quy trình ghi nhận Lead.",
      x: 1520,
      y: 1150,
      radius: 22,
      color: "#ec4899",
      action: "demo-panel",
      demoType: "mkt-lead",
      relatedProducts: ["leadscout-b2b", "omnipost-social"],
      icon: "user-round-plus"
    },
    {
      id: "sat-mkt-ads",
      type: "satellite",
      sector: "marketing",
      title: "Ads Performance Dashboard",
      desc: "Đo lường hiệu suất chạy quảng cáo. Xem mô phỏng biểu đồ CPC và conversion thu hút khách hàng.",
      x: 1670,
      y: 1300,
      radius: 22,
      color: "#ec4899",
      action: "demo-panel",
      demoType: "mkt-ads",
      relatedProducts: ["leadscout-b2b"],
      icon: "chart-column-increasing"
    },

    // 4. Data Satellites
    {
      id: "sat-data-scrape",
      type: "satellite",
      sector: "data",
      title: "DeepScrape Web Extractor",
      desc: "Trạm thu thập dữ liệu sản phẩm từ web. Chạy thử quy trình cào thông tin giá bán sản phẩm từ 1 link giả lập.",
      x: 850,
      y: 1600,
      radius: 22,
      color: "#34d399",
      action: "demo-panel",
      demoType: "data-scrape",
      relatedProducts: ["deepscrape-data"],
      icon: "scan-search"
    },
    {
      id: "sat-data-clean",
      type: "satellite",
      sector: "data",
      title: "Data Cleaning Terminal",
      desc: "Bộ xử lý chuẩn hóa dữ liệu. Nhấn chạy để lọc bỏ các dòng dữ liệu trùng lặp hoặc thiếu thông tin.",
      x: 1000,
      y: 1750,
      radius: 22,
      color: "#34d399",
      action: "demo-panel",
      demoType: "data-clean",
      relatedProducts: ["deepscrape-data", "insightful-analytics"],
      icon: "filter"
    },

    // 5. Developer Satellites
    {
      id: "sat-dev-api",
      type: "satellite",
      sector: "developer",
      title: "SecureGuard API Terminal",
      desc: "Giả lập API client/server endpoint. Chạy test request HTTP để kiểm tra tường lửa Rate Limit.",
      x: 480,
      y: 1150,
      radius: 22,
      color: "#3b82f6",
      action: "demo-panel",
      demoType: "dev-api",
      relatedProducts: ["secureguard-api"],
      icon: "webhook"
    },
    {
      id: "sat-dev-test",
      type: "satellite",
      sector: "developer",
      title: "Unit Test Automated Suite",
      desc: "Bộ kiểm thử tự động. Nhấn để mô phỏng quy trình kiểm tra mã nguồn chạy 6 test suites thành công.",
      x: 330,
      y: 1300,
      radius: 22,
      color: "#3b82f6",
      action: "demo-panel",
      demoType: "dev-test",
      relatedProducts: ["aetherai-code"],
      icon: "test-tube"
    },
    {
      id: "sat-dev-security",
      type: "satellite",
      sector: "developer",
      title: "Security Scanner Beacon",
      desc: "Quét lỗ hổng bảo mật. Chạy giả lập audit quét các file hệ thống để phát hiện rủi ro Sql Injection.",
      x: 480,
      y: 1450,
      radius: 22,
      color: "#3b82f6",
      action: "demo-panel",
      demoType: "dev-security",
      relatedProducts: ["secureguard-api"],
      icon: "shield-check"
    },

    // 6. Business Satellites
    {
      id: "sat-biz-pm",
      type: "satellite",
      sector: "business",
      title: "Task Kanban Board",
      desc: "Giả lập bảng quản lý công việc của Nexus Flow. Click kéo thả và dịch chuyển thẻ công việc qua lại các cột.",
      x: 480,
      y: 550,
      radius: 22,
      color: "#8b5cf6",
      action: "demo-panel",
      demoType: "biz-pm",
      relatedProducts: ["nexus-flow-crm"],
      icon: "kanban-square"
    },

    // --------------------------------------------------------------------------
    // UTILITY STATIONS
    // --------------------------------------------------------------------------
    {
      id: "util-search",
      type: "utility",
      title: "Universal Search Satellite",
      desc: "Trạm tìm kiếm toàn thư viện KDG. Nhập tên sản phẩm, danh mục để quét định vị nhanh trên bản đồ.",
      x: 750,
      y: 750,
      radius: 26,
      color: "#3b82f6",
      action: "util-search",
      icon: "search"
    },
    {
      id: "util-cart",
      type: "utility",
      title: "E-Commerce Cart Station",
      desc: "Trạm quản lý giỏ hàng của bạn. Click để xem nhanh các tool đã thêm, nhập mã giảm giá và chuyển tới thanh toán.",
      x: 1250,
      y: 750,
      radius: 26,
      color: "#22d3ee",
      action: "util-cart",
      icon: "shopping-cart"
    },
    {
      id: "util-wishlist",
      type: "utility",
      title: "Wishlist Moon Node",
      desc: "Hành tinh lưu trữ các sản phẩm bạn đã yêu thích. Click để quản lý danh sách yêu thích và chuyển nhanh vào giỏ hàng.",
      x: 750,
      y: 1250,
      radius: 26,
      color: "#ec4899",
      action: "util-wishlist",
      icon: "heart"
    },
    {
      id: "util-compare",
      type: "utility",
      title: "Compare Gate Terminal",
      desc: "Trạm so sánh tính năng và thông số kỹ thuật. Click để lựa chọn so sánh trực quan tối đa 3 sản phẩm KDG cùng lúc.",
      x: 1250,
      y: 1250,
      radius: 26,
      color: "#34d399",
      action: "util-compare",
      icon: "columns-3"
    },
    {
      id: "util-support",
      type: "utility",
      title: "Support Beacon Station",
      desc: "Trạm phát sóng hỗ trợ khách hàng. Click để đọc các câu hỏi thường gặp FAQ hoặc mở hộp thư gửi yêu cầu hỗ trợ kỹ thuật.",
      x: 1000,
      y: 1250,
      radius: 26,
      color: "#8b5cf6",
      action: "util-support",
      icon: "life-buoy"
    }
  ];

  // Helper function to validate node actions
  function validateSphereNodes() {
    let invalidCount = 0;
    universeObjects.forEach(obj => {
      const hasAction = obj.action || obj.route || obj.demoType;
      if (!hasAction) {
        console.error(`[ERROR] Sphere node "${obj.id}" has no useful action`);
        invalidCount++;
      }
    });
    if (invalidCount === 0) {
      console.log("[INFO] validateSphereNodes: 100% of sphere nodes have useful actions.");
    }
  }

  validateSphereNodes();

  function getNodeIcon(iconName) {
    const path = IconRegistry[iconName] || IconRegistry["circle-help"];
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  }

  // Expose to App
  window.UniverseData = {
    sectors: sectors,
    objects: universeObjects,
    iconRegistry: IconRegistry,
    getNodeIcon: getNodeIcon
  };
})();
