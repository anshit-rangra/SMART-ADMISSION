

// Loader Component with inline styles
const Loader = () => {
    
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '30px 40px',
        borderRadius: '12px',
        boxShadow: '0 5px 25px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          display: 'inline-block',
          position: 'relative',
          width: '80px',
          height: '80px'
        }}>
          {[...Array(4)].map((_, i) => (
            <div key={i} style={{
              boxSizing: 'border-box',
              display: 'block',
              position: 'absolute',
              width: '64px',
              height: '64px',
              margin: '8px',
              border: '6px solid',
              borderColor: i === 1 ? '#B98650 transparent transparent transparent' : '#AF9164 transparent transparent transparent',
              borderRadius: '50%',
              animation: 'spinner-rotate 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite',
              animationDelay: i === 0 ? '-0.45s' : i === 1 ? '-0.3s' : i === 2 ? '-0.15s' : '0s'
            }}></div>
          ))}
        </div>
        <p style={{
          marginTop: '20px',
          fontSize: '18px',
          color: '#B98650',
          fontWeight: '500'
        }}>Loading...</p>
      </div>
      
      <style>{`
        @keyframes spinner-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};


export default Loader