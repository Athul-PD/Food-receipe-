import './About.css';
import aboutme from '../../assets/aboutme.jpg';
import { ourTeamDetails } from '../../datas/ourteam';
 
function About() {
    const PurTeam = () => {
        return(
            <>
            {ourTeamDetails.map((item,i)=>(
            <div key={i} className="indidvidual_team">
                <img src={item.img} alt="our team" />
                <h4>{item.name}</h4>
                <p>{item.text}</p>
            </div>
            ))}
            </>

        )
    }
    return(
        <div className="about_container">
            <div className="about_top_section">
                <div className="about_image">
                    <img src={aboutme} alt="Aboutme" />
                </div>
                <div className="about_details_section">
                    <h1>About Me</h1>
                    <h3>HI, MY NAME IS LINDSAY</h3>
                    <p>And YumBook is my little corner of the internet!</p>
                    <p>I'm the voice, author, and creator behind Pinch of Yum. What started as a casual hobby over 14 years ago in 2010 while I was working as a fourth grade teacher has now grown into a full-blown business (!!) that reaches millions of people with fun recipes each month, with content that has been featured on The Kitchn, CNN, Refinery29, Brit + Co, POPSUGAR, Huffington Post, The Everymom, PureWow, and more.</p>
                    <p>I live in Saint Paul, MN with my husband Bjork and our dog Sage. My favorite things in life are a big plate of pad Thai, sunny days, and going to the dog park</p>
                </div>
            </div>
            <div className="about_bottom_section">
                <h3>I LOVE FOOD</h3>
                <p>In this space, I am always sharing fresh, flavorful, (mostly) healthy recipes that I love to make and eat in my real, actual, every day life. If I wouldn’t eat it in real life, I won’t put in on the blog. My goal is to inspire you with food that is both approachable AND exciting, whether you’re cooking for yourself, your family, your roommates, or your friends. I want you to be so excited about these recipes that you eagerly await 5pm when you can go home from work and start cooking.</p>
                <p>On a related note, I absolutely LOVE seeing the food that you’re making. It will make my day if you tag @YumBook in your Instagram photos and stories! We love to shout out our favorites on Fridays with our Reader Awards on Instagram Stories.</p>
            </div>
            <div className="ourteam_intro">
                <h2>OUR TEAM</h2>
                <p>We have an entire team of geniuses behind us at Pinch of Yum who are experts in a little bit of everything – from customer service, to social media, to videography, to assisting with recipe shoots. They are EVERYTHING.</p>
                <p>Our team helps keep it all running smoothly.</p>
            </div>
            <div className="our_team">
                <PurTeam />
            </div>
        </div>
    )
}

export default About; 