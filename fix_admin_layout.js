const fs = require('fs');
const path = require('path');

const layoutPath = path.join(__dirname, 'src', 'masterLayout', 'MasterLayout.jsx');
let content = fs.readFileSync(layoutPath, 'utf8');

// 1. Replace the entire sidebar menu with our B2B links
const startMenuIndex = content.indexOf("<ul className='sidebar-menu' id='sidebar-menu'>");
// find the closing </ul> for the sidebar menu by matching the exact surrounding structure
const endMenuIndex = content.indexOf("</ul>\n          </div>\n        </div>\n      </aside>");

if (startMenuIndex !== -1 && endMenuIndex !== -1) {
  const newMenu = `<ul className='sidebar-menu' id='sidebar-menu'>
            <li className='sidebar-menu-group-title'>B2B Operations</li>
            <li>
              <Link href='/verification-queue' className={pathname === "/verification-queue" ? "active-page" : ""}>
                <Icon icon='solar:check-circle-outline' className='menu-icon' />
                <span>Verification Queue</span>
              </Link>
            </li>
            <li>
              <Link href='/inquiries' className={pathname === "/inquiries" ? "active-page" : ""}>
                <Icon icon='solar:document-text-outline' className='menu-icon' />
                <span>Inquiries & Quotes</span>
              </Link>
            </li>
            <li>
              <Link href='/order-tracking' className={pathname === "/order-tracking" ? "active-page" : ""}>
                <Icon icon='solar:box-outline' className='menu-icon' />
                <span>Order Tracking</span>
              </Link>
            </li>

            <li className='sidebar-menu-group-title'>Onboarding Workflow</li>
            <li>
              <Link href='/buyer-registration' className={pathname === "/buyer-registration" ? "active-page" : ""}>
                <Icon icon='solar:user-plus-outline' className='menu-icon' />
                <span>Buyer Onboarding</span>
              </Link>
            </li>
            <li>
              <Link href='/seller-registration' className={pathname === "/seller-registration" ? "active-page" : ""}>
                <Icon icon='solar:buildings-outline' className='menu-icon' />
                <span>Supplier Onboarding</span>
              </Link>
            </li>
          `;
  content = content.substring(0, startMenuIndex) + newMenu + content.substring(endMenuIndex);
}

// 2. Replace empty logo with APL text
content = content.replace(/<img\s*src='assets\/images\/logo\.png'\s*alt='site logo'\s*className='light-logo'\s*\/>/g, "<h4 className='text-white mb-0'>APL Admin</h4>");
content = content.replace(/<img\s*src='assets\/images\/logo-light\.png'\s*alt='site logo'\s*className='dark-logo'\s*\/>/g, "<h4 className='text-white mb-0'>APL Admin</h4>");

// 3. Replace Profile Name
content = content.replace(/Shaidul Islam/g, "Admin User");
content = content.replace(/<span className='text-sm text-secondary-light fw-medium'>\s*Admin\s*<\/span>/g, "<span className='text-sm text-secondary-light fw-medium'>APL Systems</span>");

// 4. Update massive dummy notification dropdown (just empty it out so it's clean)
const startNotif = content.indexOf("<div className='notification-dropdown__scroll");
const endNotif = content.indexOf("</div>\n                  <div className='text-center py-12 px-16'>", startNotif);
if (startNotif !== -1 && endNotif !== -1) {
  content = content.substring(0, startNotif) + "<div className='notification-dropdown__scroll sm-scrollbar'>\n                    <div className='p-24 text-center text-secondary-light'>No new notifications</div>\n                  " + content.substring(endNotif);
}

// 5. Update footer text if exists
content = content.replace(/© 2025 WowDash\. All Rights Reserved\. Made by <a[^>]*>wowtheme7<\/a>/g, "© 2025 APL Trading. All Rights Reserved.");

fs.writeFileSync(layoutPath, content, 'utf8');
console.log('MasterLayout B2B Cleaned');
