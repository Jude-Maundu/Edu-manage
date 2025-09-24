import React from "react";

const UserDashboard = () => {
  return (
    <div className="dashboard d-flex">
      {/* ===== Sidebar (Offcanvas for mobile) ===== */}
      <div
        className="offcanvas offcanvas-start bg-dark text-white sidebar"
        tabIndex="-1"
        id="sidebarMenu"
      >
        <div className="offcanvas-header border-bottom">
          <h4 className="fw-bold mb-0">
            <i className="fas fa-camera-retro text-primary me-2"></i>
            Picha <span className="text-primary">Share</span>
          </h4>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body">
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">
                <i className="fas fa-home me-2"></i> Dashboard
              </a>
            </li>
            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">
                <i className="fas fa-user me-2"></i> Profile
              </a>
            </li>
            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">
                <i className="fas fa-images me-2"></i> Pictures
              </a>
            </li>
            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">
                <i className="fas fa-calendar-alt me-2"></i> Events
              </a>
            </li>
            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">
                <i className="fas fa-cog me-2"></i> Settings
              </a>
            </li>
          </ul>

          <div className="mt-4">
            <a
              href="/login"
              className="btn btn-outline-primary w-100 rounded-pill"
            >
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </a>
          </div>
        </div>
      </div>

      {/* ===== Main Content ===== */}
      <main className="flex-grow-1 bg-light">
        {/* Top Navbar */}
        <nav className="navbar navbar-light bg-white shadow-sm px-4 py-3">
          {/* Sidebar Toggle (only shows on small screens) */}
          <button
            className="btn btn-outline-primary d-lg-none me-3"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebarMenu"
            aria-controls="sidebarMenu"
          >
            <i className="fas fa-bars"></i>
          </button>

          <div className="ms-auto d-flex align-items-center">
            <span className="me-3 fw-bold">Hi, Jude 👋</span>
            <img
              src="https://i.pravatar.cc/40"
              alt="User"
              className="rounded-circle border"
            />
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container py-4">
          {/* Stats Row */}
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="card p-3 shadow-sm border-0">
                <div className="d-flex align-items-center">
                  <i className="fas fa-images fa-2x text-primary me-3"></i>
                  <div>
                    <h5 className="fw-bold mb-0">120</h5>
                    <small className="text-muted">Uploaded Pictures</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 shadow-sm border-0">
                <div className="d-flex align-items-center">
                  <i className="fas fa-calendar-check fa-2x text-success me-3"></i>
                  <div>
                    <h5 className="fw-bold mb-0">8</h5>
                    <small className="text-muted">Upcoming Events</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 shadow-sm border-0">
                <div className="d-flex align-items-center">
                  <i className="fas fa-users fa-2x text-warning me-3"></i>
                  <div>
                    <h5 className="fw-bold mb-0">340</h5>
                    <small className="text-muted">Followers</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Uploads */}
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white fw-bold">Recent Uploads</div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-3 col-6">
                  <img
                    src="https://source.unsplash.com/200x150/?nature"
                    className="img-fluid rounded"
                    alt="upload"
                  />
                </div>
                <div className="col-md-3 col-6">
                  <img
                    src="https://source.unsplash.com/200x150/?city"
                    className="img-fluid rounded"
                    alt="upload"
                  />
                </div>
                <div className="col-md-3 col-6">
                  <img
                    src="https://source.unsplash.com/200x150/?people"
                    className="img-fluid rounded"
                    alt="upload"
                  />
                </div>
                <div className="col-md-3 col-6">
                  <img
                    src="https://source.unsplash.com/200x150/?landscape"
                    className="img-fluid rounded"
                    alt="upload"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold">Upcoming Events</div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <i className="fas fa-music text-primary me-2"></i> Summer Music
                Fest – July 21, 2025
              </li>
              <li className="list-group-item">
                <i className="fas fa-ring text-primary me-2"></i> Cultural Wedding Gala – Aug 10, 2025
              </li>
              <li className="list-group-item">
                <i className="fas fa-laptop-code text-primary me-2"></i> Tech
                Innovators Conference – Sept 5, 2025
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
