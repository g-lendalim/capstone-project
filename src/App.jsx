import { useContext } from "react";
import { Navbar, Container, Row, Col } from "react-bootstrap";
import { BrowserRouter, Route, Routes, Link, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { AuthContext, AuthProvider } from "./components/AuthProvider";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/ProfilePage";
import AlarmPage from "./pages/AlarmPage";
import SupportPage from "./pages/SupportPage";
import CopingToolkit from "./pages/CopingToolkit";
import SupportCircle from "./pages/SupportCircle";
import EmergencyHotline from "./pages/EmergencyHotline";
import PrivateRoute from "./components/PrivateRoute";
import { Provider } from "react-redux";
import store from "./store";

function Layout() {
  const auth = getAuth();
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);

  const handleLogout = () => {
    if (currentUser) {
      auth
        .signOut()
        .then(() => {
          navigate("/login");
        })
        .catch((error) => {
          console.error("Logout Error: ", error);
        });
    }
  };

  return (
    <>
      <Navbar fixed="bottom" className="bg-white shadow-lg border-top">
        <Container>
          <Row className="w-100 text-center">
            <Col>
              <Navbar.Text
                as={Link}
                to="/home"
                className="d-block text-dark text-decoration-none"
              >
                <i className="bi bi-house"></i>
                <small className="d-block">Home</small>
              </Navbar.Text>
            </Col>
            <Col>
              <Navbar.Text
                as={Link}
                to="/alarm"
                className="d-block text-dark text-decoration-none"
              >
                <i className="bi bi-alarm"></i>
                <small className="d-block">Alarms</small>
              </Navbar.Text>
            </Col>
            <Col>
              <Navbar.Text
                as={Link}
                to="/profile"
                className="d-block text-dark text-decoration-none"
              >
                <i className="bi bi-journal"></i>
                <small className="d-block">Journal</small>
              </Navbar.Text>
            </Col>
            <Col>
              <Navbar.Text
                as={Link}
                to="/support"
                className="d-block text-dark text-decoration-none"
              >
                <i className="bi bi-people"></i>
                <small className="d-block">Support</small>
              </Navbar.Text>
            </Col>
            <Col>
              {currentUser ? (
                <Navbar.Text
                  onClick={handleLogout}
                  role="button"
                  className="d-block text-dark text-decoration-none text-center"
                >
                  <i className="bi bi-box-arrow-right"></i>
                  <small className="d-block">Logout</small>
                </Navbar.Text>
              ) : (
                <Navbar.Text
                  as={Link}
                  to="/login"
                  className="d-block text-dark text-decoration-none text-center"
                >
                  <i className="bi bi-box-arrow-in-right"></i>
                  <small className="d-block">Login</small>
                </Navbar.Text>
              )}
            </Col>
          </Row>
        </Container>
      </Navbar>

      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Layout />
                </PrivateRoute>
              }
            >
              <Route path="home" element={<Dashboard />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="alarm" element={<AlarmPage />} />
              <Route path="support" element={<SupportPage />} />
              <Route path="coping" element={<CopingToolkit />} />
              <Route path="contact" element={<SupportCircle />} />
              <Route path="emergency" element={<EmergencyHotline />} />
            </Route>
            <Route path="*" element={<AuthPage />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </AuthProvider>
  );
}
