import Header from "../components/header";
import Card from "../components/card";
import Todocont from "../components/todocontainer";
import { useLocation } from "react-router-dom"

function Landing() {
    const data = useLocation()
    return (
    <div className="bg-black p-16">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <Header name={data.store?.user}></Header>
                <div className="flex justify-between gap-7 my-5 flex-wrap">

                    <Card bgcolor={"#8272DA"} title={"22"} subtitle={"Unknown"} />
                    <Card bgcolor={"#FD6663"} title={"December 07"} subtitle={"22:35:59"} />
                    <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />
                </div>
                <Todocont />
            </div>
        </div>
    )

}
export default Landing