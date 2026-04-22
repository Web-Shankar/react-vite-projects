import { Bookmark } from 'lucide-react'

function Cards(props) {
    return (
        <>

            <div className="cards">

                <div className="top_bar">
                    <div className="img_thumb"><img src={props.logo} alt="amazone" /></div>
                    <div className="save_btn">save <Bookmark size={18} /></div>
                </div>

                <div className="middle_bar">
                    <div className="sub_title">
                        <h6>{props.company}</h6>
                        <span>{props.posted}</span>
                    </div>
                    <div className="post_title">
                        <h1>{props.role}</h1>
                    </div>
                    <div className="btns">
                        <span>{props.type}</span>
                        <span>{props.level}</span>
                    </div>
                </div>

                <div className="bottom_bar">
                    <div className="left_side">
                        <h6>{props.salary}</h6>
                        <span>{props.location}</span>
                    </div>
                    <div className="right_side">
                        <button>Apply Now</button>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Cards