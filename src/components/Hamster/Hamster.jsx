import coin from '../../assets/coin.svg'
import styles from "./Hamster.module.scss"
import { useState } from 'react'
import x from '../../assets/x.svg'
import coin1 from '../../assets/coin1.svg'



function Hamster() {

    const [show, setShow] = useState(false)


    return (
        <div>

            {show && (

                <div className={styles.module}>

                    <button onClick={() => setShow(false)} className={styles.x} >

                        <img className={styles.x} src={x} alt="" />

                        <div className={styles.ear1}>

                            <div className={styles.ear}>

                                <p className={styles.left}>lvl 1 |</p>



                                <div className={styles.per}>
                                    <p>+2</p>

                                    <img className={styles.one} src={coin1} alt="" />

                                </div>

                                <div className={styles.tap}>

                                    <p className={styles.tap1}> -1000</p>
                                    <img className={styles.one} src={coin1} alt="" />

                                </div>

                            </div>


                            <div className={styles.ear}>

                                <p className={styles.left}>lvl 1 |</p>



                                <div className={styles.per}>
                                    <p>+2</p>

                                    <img className={styles.one} src={coin1} alt="" />

                                </div>

                                <div className={styles.tap}>

                                    <p className={styles.tap1}> -1000</p>
                                    <img className={styles.one} src={coin1} alt="" />

                                </div>


                            </div>

                            <div className={styles.ear}>

                                <p className={styles.left}>lvl 1 |</p>



                                <div className={styles.per}>
                                    <p>+2</p>

                                    <img className={styles.one} src={coin1} alt="" />

                                </div>

                                <div className={styles.tap}>

                                    <p className={styles.tap1}> -1000</p>
                                    <img className={styles.one} src={coin1} alt="" />

                                </div>


                            </div>

                        </div>

                    </button>

                </div>


            )}

            <h1 className={styles.kombat}>Hamster Kombat</h1>

            <div className={styles.father}>

                <button onClick={() => setShow(true)} className={styles.card}>

                    <h3 className={styles.tap}>Earn per tap</h3>

                    <div className={styles.box1}>

                        <img className={styles.coin} src={coin} alt="" />
                        <p className={styles.text}>+12</p>

                    </div>

                </button>

                <div className={styles.card1}>

                    <h3 className={styles.tap1}>Coins to level up</h3>

                    <div className={styles.box1}>

                        <p className={styles.textt}>+10M</p>

                    </div>

                </div>

                <div className={styles.card2}>

                    <h3 className={styles.tap2}>Profit per hour</h3>

                    <div className={styles.box2}>

                        <img className={styles.coin} src={coin} alt="" />
                        <p className={styles.text2}>+636</p>

                    </div>

                </div>

            </div>

        </div>
    )

}

export default Hamster;