export default function Home() {
  return (
    <div className="page">
      <main className="home-main">
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-badge">ระบบแจ้งซ่อมอุปกรณ์ไอทีออนไลน์</span>
            <h1 className="hero-title">แจ้งซ่อมได้ง่าย รวดเร็ว และติดตามสถานะได้ทันที</h1>
            <p className="hero-text">
              ออกแบบ UX/UI ให้ใช้งานบนมือถือได้เป็นหลัก ลดขั้นตอนการกรอกข้อมูล และช่วยให้ผู้ใช้ส่งคำร้องซ่อมได้อย่างมั่นใจในทุกสถานะการบริการ
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#request">
                แจ้งซ่อมตอนนี้
              </a>
              <a className="button button-secondary" href="#steps">
                ดูวิธีใช้งาน
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="status-pill">เปิดให้บริการ 08:00 - 18:00</div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>100%</strong>
                <span>ติดตามสถานะได้ทันที</span>
              </div>
              <div className="hero-stat">
                <strong>4</strong>
                <span>ขั้นตอนใช้งานชัดเจน</span>
              </div>
              <div className="hero-stat">
                <strong>24 ชม.</strong>
                <span>แจ้งเตือนและอัปเดตอย่างรวดเร็ว</span>
              </div>
            </div>
          </aside>
        </section>

        <section className="section summary-section">
          <div className="section-header">
            <p className="section-tag">ทำไมต้องเลือกระบบนี้</p>
            <h2>UX/UI ออกแบบให้ใช้งานง่ายและไว้วางใจได้</h2>
          </div>
          <div className="summary-grid">
            <article className="summary-card">
              <h3>หน้าจอเข้าใจง่าย</h3>
              <p>ออกแบบข้อมูลให้เห็นชัดเจน ทำให้ผู้ใช้สามารถแจ้งซ่อมได้ทันทีโดยไม่สับสน</p>
            </article>
            <article className="summary-card">
              <h3>ลดขั้นตอนซ้ำ</h3>
              <p>จัดลำดับการกรอกข้อมูลให้กระชับ พร้อมคำแนะนำในการกรอกแต่ละส่วน</p>
            </article>
            <article className="summary-card">
              <h3>รองรับมือถือเป็นหลัก</h3>
              <p>แสดงผลดีทั้งบนสมาร์ทโฟนและแท็บเล็ต ด้วยปุ่มใหญ่และช่องว่างเพียงพอ</p>
            </article>
          </div>
        </section>

        <section id="request" className="section">
          <div className="section-header">
            <p className="section-tag">เริ่มต้นใช้งาน</p>
            <h2>แจ้งซ่อมและติดตามได้จากทุกที่</h2>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>ระบุข้อมูลเครื่อง</h3>
              <p>กรอกประเภทอุปกรณ์ ยี่ห้อ และอาการเสียอย่างละเอียด เพื่อให้ทีมช่างตอบโจทย์ได้แม่นยำ</p>
            </article>
            <article className="feature-card">
              <h3>เลือกรูปแบบส่งมอบ</h3>
              <p>เลือกส่งมาศูนย์เอง หรือให้ทีมงานรับถึงที่พักและสำนักงาน</p>
            </article>
            <article className="feature-card">
              <h3>ติดตามสถานะ</h3>
              <p>ดูสถานะซ่อม ตรวจสอบค่าใช้จ่าย และรับแจ้งเตือนผ่านระบบทันที</p>
            </article>
          </div>
        </section>

        <section id="steps" className="section section-alt">
          <div className="section-header">
            <p className="section-tag">ขั้นตอนการใช้</p>
            <h2>4 ขั้นตอนเรียบง่ายสำหรับผู้ใช้ทุกคน</h2>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">1</span>
              <h3>เลือกอุปกรณ์</h3>
              <p>ระบุประเภทเครื่องที่ต้องการซ่อมและอาการที่เกิดขึ้น</p>
            </div>
            <div className="step-card">
              <span className="step-number">2</span>
              <h3>กรอกข้อมูล</h3>
              <p>ใส่ข้อมูลเครื่องและปัญหาให้ครบถ้วน พร้อมแนบหมายเลขผู้ใช้หากมี</p>
            </div>
            <div className="step-card">
              <span className="step-number">3</span>
              <h3>ยืนยันการรับ</h3>
              <p>เลือกวันเวลาส่งเครื่องหรือให้ทีมงานรับถึงที่</p>
            </div>
            <div className="step-card">
              <span className="step-number">4</span>
              <h3>ติดตามผล</h3>
              <p>ดูสถานะซ่อมและรับการแจ้งเตือนเมื่อมีการอัปเดต</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <p className="section-tag">สิ่งที่คุณจะได้รับ</p>
            <h2>บริการที่เน้นความชัดเจนและความสะดวก</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>อัปเดตสถานะทันที</h3>
              <p>ติดตามการดำเนินงานได้ทุกขั้นตอนโดยไม่ต้องโทรสอบถาม</p>
            </div>
            <div className="benefit-card">
              <h3>ช่างเชี่ยวชาญ</h3>
              <p>ทีมงานมีความรู้ด้านไอทีและเข้าใจปัญหาของผู้ใช้ในภาคการศึกษา</p>
            </div>
            <div className="benefit-card">
              <h3>ฟีดแบ็กใช้งานง่าย</h3>
              <p>ออกแบบหน้าเว็บให้ใช้งานสะดวก และลดความซับซ้อนของคำร้อง</p>
            </div>
          </div>
        </section>

        <section className="section profile-section">
          <div className="section-header">
            <p className="section-tag">ผู้พัฒนาเว็บไซต์</p>
            <h2>นางสาววรัญญา วรรณวงษ์</h2>
          </div>
          <div className="profile-card">
            <div className="profile-avatar">ว</div>
            <div className="profile-details">
              <p className="profile-role">ระดับ ปวส.1</p>
              <p className="profile-description">
                นักพัฒนาเว็บระบบแจ้งซ่อมอุปกรณ์ไอทีออนไลน์ มีความเชี่ยวชาญด้านการกีฬา และมุ่งเน้นการออกแบบประสบการณ์ผู้ใช้ที่เรียบง่าย สบายตา และเข้าใจง่าย
              </p>
              <div className="profile-skills">
                <span>ความเชี่ยวชาญ: การกีฬา</span>
                <span>ออกแบบ Mobile-first</span>
                <span>UX/UI ที่ใช้งานง่าย</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
