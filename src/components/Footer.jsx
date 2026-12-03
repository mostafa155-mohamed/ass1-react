
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div>
          <h2>عدسة.</h2>
          <p>
            وجهتك لتعلم التصوير الفوتوغرافي
            واكتشاف الإبداع.
          </p>
        </div>

        <div>
          <h3>روابط سريعة</h3>
          <Link to="/">الرئيسية</Link>
          <Link to="/blog">المدونة</Link>
        </div>

        <div>
          <h3>معلومات</h3>
          <Link to="/privacy">سياسة الخصوصية</Link>
          <Link to="/terms">شروط الاستخدام</Link>
        </div>

      </div>

      <p className="copyright">
        © 2026 عدسة. جميع الحقوق محفوظة.
      </p>

    </footer>
  );
}
