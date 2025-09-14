/**
 =========================================================
 * Soft UI Dashboard React - v4.0.1
 =========================================================

 * Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-react
 * Copyright 2023 Creative Tim[](https://www.creative-tim.com)

 Coded by www.creative-tim.com

 =========================================================

 * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 */

import { useEffect } from "react";

// react-router-dom components
import { useLocation } from "react-router-dom";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftFooter from "examples/Footer";

// Soft UI Dashboard React context
import { useSoftUIController, setLayout } from "context";

function DashboardLayout({ children }) {
    const [controller, dispatch] = useSoftUIController();
    const { miniSidenav } = controller || {}; // Sécurisation si controller est undefined
    const { pathname } = useLocation();

    useEffect(() => {
        if (dispatch) {
            setLayout(dispatch, "dashboard");
        }
    }, [pathname, dispatch]);

    return (
        <SoftBox
            sx={({ breakpoints, transitions, functions: { pxToRem } }) => ({
                p: 3,
                position: "relative",
                [breakpoints.up("xl")]: {
                    marginLeft: miniSidenav ? pxToRem(120) : pxToRem(274),
                    transition: transitions.create(["margin-left", "margin-right"], {
                        easing: transitions.easing.easeInOut,
                        duration: transitions.duration.standard,
                    }),
                },
            })}
        >
            {children}
            <SoftFooter
                company={{ href: "https://www.creative-tim.com/", name: "Creative Tim" }}
                links={[
                    { href: "https://www.creative-tim.com/", name: "Creative Tim" },
                    { href: "https://www.creative-tim.com/presentation", name: "About Us" },
                    { href: "https://www.creative-tim.com/blog", name: "Blog" },
                    { href: "https://www.creative-tim.com/license", name: "License" },
                ]}
            />
        </SoftBox>
    );
}

// Typechecking props for the DashboardLayout
DashboardLayout.propTypes = {
    children: PropTypes.node.isRequired,
};

export default DashboardLayout;