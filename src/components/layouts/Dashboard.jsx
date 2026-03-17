import Stats from '../Stats'
import CountDown from '../Countdown'
import History from '../History'

export default function Dashboard() {

    return(
        <section id="dashboard">
            <Stats/>
            <CountDown/>
            <History/>
        </section>
    )
}