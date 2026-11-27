import Navbar from "./Navbar";
import NavigationTabs from "./NavigationTabs";
import Sidebar from "./Sidebar";

// The Layout component serves as a wrapper for the entire application layout. It includes the Navbar at the top, the NavigationTabs below it, and a Sidebar on the side. The main content of the page is rendered within the <main> element, which is passed as children to the Layout component. This structure allows for consistent navigation and layout across different pages of the application.
function Layout({ children }) {
    return (
        <div className="app-layout">
            <Navbar />

            <NavigationTabs />

            <div className="main-layout">
                <Sidebar />

                <main className="page-content">{children}</main>
            </div>
        </div>
    );
}

export default Layout;
