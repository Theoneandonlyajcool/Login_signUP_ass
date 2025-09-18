import { useState } from "react";
import "./Header.css";
import { MdMenu } from "react-icons/md";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";

const Header = () => {
  const [mobileMenuContent, SetMobileMenuContent] = useState(false);

  return (
    <div className="Header_cont">
      <div className="Header_child">
        {/* links and logo */}
        <div className="ll_holder">
          {/* logo */}
          <div>
            <Link
              to="/"
              style={{
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: "2rem",
                color: "black",
              }}
            >
              Logo
            </Link>
          </div>

          {/* links */}
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Shop</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* buttons */}
        <div className="Header_btns_holder">
          <div style={{ position: "relative" }}>
            <FiShoppingCart style={{ fontSize: "2rem" }} />
            <p
              style={{
                position: "absolute",
                top: "-10px",
                right: "-10px",
                backgroundColor: "red",
                height: "1.2rem",
                width: "1.2rem",
                borderRadius: "50%",
                color: "white",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              1
            </p>
          </div>

          <Link to="Login" className="Header_login_btn">
            Login
          </Link>
          <Link to="/Signup" className="Header_signup_btn">
            Sign up
          </Link>
        </div>

        {/* Mobile menu */}
        <div className="mobile_menu_holder">
          <MdMenu
            className="mobile_menu"
            onClick={() => SetMobileMenuContent(!mobileMenuContent)}
          />

          {/* Mobile menu content */}
          {/* 
          {mobileMenuContent && (
            <div className="mobile_menu_content_holder">
              <div className="mobile_menu_content">
                <ul>
                  <li>Home</li>
                  <li>About </li>
                  <li>Shop</li>
                  <li>Contact</li>
                </ul>

                
                <div className="Your_cart_holder">
                  <h1>Your cart</h1>
                  <div className="Cart_items_holder"></div>
                  <button className="Checke_out_btn">Check out</button>
                </div>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default Header;
