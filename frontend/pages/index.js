import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>E-commerce</title>
        <meta name="description" content="Bem-vindo ao nosso e-commerce" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1>Bem-vindo ao E-commerce!</h1>
        <p>Loja em construção...</p>
      </main>
    </div>
  )
}
