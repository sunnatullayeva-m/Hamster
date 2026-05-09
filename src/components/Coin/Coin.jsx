import { useState } from 'react'
import img from '../../assets/11.svg'
import styles from "./Coin.module.scss"
import header from '../../assets/header.svg'


function Coin() {
    const [count, setCount] = useState(0)
    const [text, setText] = useState(false)

    return (
        <div>

            <div className={styles.header}>

                <img src={header} alt="" />
                <h1 className={styles.notes}
                >{count}</h1>

            </div>

            <img
                className={styles.img}
                src={img}
                alt=""
                onClick={() => {
                    setCount(count + 1)
                    setText(true)
                    setTimeout(() => {
                        setText(false)
                    }, 1000)
                }}
            />

            <h1 className={text ? styles.first : styles.second}>+1</h1>





        </div>
    )
}

export default Coin;