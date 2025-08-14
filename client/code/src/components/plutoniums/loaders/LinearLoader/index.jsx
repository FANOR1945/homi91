export const LinearLoader=({ progress })=> {
  return (
    <>
      <div style={{ width: '80%', backgroundColor: '#eee', borderRadius: 10, overflow: 'hidden' }}>
        <div
          style={{
            width: `${progress}%`,
            height: 20,
            backgroundColor: '#1890ff',
            transition: 'width 0.1s linear',
            borderRadius: 10,
          }}
        />
      </div>
      <div style={{ color: '#fff', marginTop: 10, fontWeight: 'bold', userSelect: 'none' }}>
        {progress}%
      </div>
    </>
  );
}