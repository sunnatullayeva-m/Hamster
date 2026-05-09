import footer from '../../assets/footer.svg'
import styles from "./Footer.module.scss"
import footer1 from '../../assets/footer1.svg'
import footer2 from '../../assets/footer2.svg'
import footer3 from '../../assets/footer3.svg'
import footer4 from '../../assets/footer4.svg'
import footer5 from '../../assets/footer5.svg'
import coin1 from '../../assets/coin1.svg'
import m from '../../assets/m.svg'
import m1 from '../../assets/m1.svg'
import m3 from '../../assets/m3.svg'
import x from '../../assets/x.svg'
import { useState } from 'react'



function Footer() {

    const [isClicked, setIsClicked] = useState(false);

    const handleClick = () => {
        setIsClicked(true);

        setTimeout(() => {
            setIsClicked(false);
        }, 10000);
    };

    const [show, setShow] = useState(false)


    return (
        <div>


            {show && (

                <div className={styles.module}>

                    <button onClick={() => setShow(false)} className={styles.x} >
                        
                        <img src={x} alt="" />

                         </button>

                    <div className={styles.module1}>

                        <div className={styles.card}>
                            <div className={styles.m}>

                                <img src={m} alt="" />
                                <h2 className={styles.top}>Тоp 10 cmc pairs</h2>

                            </div>

                            <p className={styles.profi}>Profit per hour</p>

                            <div className={styles.dollar}>

                                <img src={coin1} alt="" />
                                <p>120</p>

                            </div>

                            <hr />

                            <div className="iv">

                                <p className={styles.ivi}>lvl 1</p>
                                <div className={styles.dollar1}>

                                    <img src={coin1} alt="" />
                                    <p>192</p>

                                </div>

                            </div>

                        </div>

                        <div className={styles.card1}>

                            <div className={styles.m}>

                                <img src={m1} alt="" />
                                <h2 className={styles.top}>Mene coins</h2>

                            </div>

                            <p className={styles.profi1}>Profit per hour</p>

                            <div className={styles.dollarr}>

                                <img src={coin1} alt="" />
                                <p>376</p>

                            </div>

                            <hr className={styles.hr} />

                            <div className="iv">

                                <p className={styles.ivi}>lvl 1</p>
                                <div className={styles.dollar2}>

                                    <img src={coin1} alt="" />
                                    <p>2.3K</p>

                                </div>

                            </div>

                        </div>

                        <div className={styles.card2}>


                            <div className={styles.m}>

                                <img src={m3} alt="" />
                                <h2 className={styles.top}>Margin trading x10</h2>

                            </div>

                            <p className={styles.profii1}>Profit per hour</p>

                            <div className={styles.dollaar}>

                                <img src={coin1} alt="" />
                                <p>997</p>

                            </div>

                            <hr className={styles.hrr} />

                            <div className="iv">

                                <p className={styles.ivi}>lvl 1</p>
                                <div className={styles.dollar21}>

                                    <img src={coin1} alt="" />
                                    <p>11.2K</p>

                                </div>

                            </div>

                        </div>

                    </div>


                </div>

            )}



            <div className={styles.perent}>

                <div className={styles.ong}>

                    <img src={footer} alt="" />
                    <h2 className={styles.notes}>6500 / 6500</h2>

                </div>

                <div className={styles.chap}>

                    <h2 className={styles.boost}>Boost</h2>

                </div>

            </div>

            <div className={styles.footer}>



                <div className={`${styles.active} ${isClicked ? styles.selected : ""}`}
                    onClick={handleClick}>

                    <img src={footer1} alt="" />
                    <button onClick={() => setShow(true)} className={styles.exchange}>Exchange</button>

                </div>



                <div className={styles.active}>

                    <img className={styles.footer2} src={footer2} alt="" />
                    <p className={styles.exchange}>Mine</p>

                </div>


                <div className={styles.active}>

                    <img className={styles.footer2} src={footer3} alt="" />
                    <p className={styles.exchange}>Friends</p>

                </div>

                <div className={styles.active}>

                    <img className={styles.footer2} src={footer4} alt="" />
                    <p className={styles.exchange}>Earn</p>

                </div>

                <div className={styles.active}>

                    <img src={footer5} alt="" />
                    <p className={styles.exchange}>Airdrop</p>


                </div>

            </div>

        </div>
    )
}

export default Footer;