import { Outlet, useNavigation } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import SideNav from "../SideNav/SideNav";
import "./Root.css"

const Root = () => {
    const navigation = useNavigation()
    const isNavigating = Boolean(navigation.location)
    return (
        <div>
            <Header></Header>
            <div className="root-main">
                <SideNav>

                </SideNav>
                {
                    isNavigating && <span>Loading........</span>
                }
                <Outlet>

                </Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;