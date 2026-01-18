const Favorite = () => {
  return (
    <div
      style={{
        marginTop: '100px',   // force below navbar
        position: 'relative',
        zIndex: 60,           // higher than navbar (z-50)
        background: 'white',
        minHeight: '100vh',
        padding: '24px',
        color: 'black'
      }}
    >
      <h1 style={{ fontSize: '32px', fontWeight: 'bold' }}>
        FAVORITE PAGE WORKS
      </h1>

      <p>This content is now forced above the navbar.</p>
    </div>
  )
}

export default Favorite
