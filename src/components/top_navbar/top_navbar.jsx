import './top_navbar.css'
const TopNavbar = () => {
    return (
        <div className='topnavbar'>
            <div className="inner_top_nav container">
                <p>
                    <img src="/location_icon.png" alt="" />
                    Find a Store
                </p>

                <div>
                    <a href="#"><img src="/twitter_icon.png" alt="" /></a>
                    <a href="#"><img src="/facebook_icon.png" alt="" /></a>
                    <a href="#"><img src="/instagram_icon.png" alt="" /></a>
                    <a href="#"><img src="/youtube_icon.png" alt="" /></a>
                </div>
            </div>
        </div>
    )
}

export default TopNavbar
