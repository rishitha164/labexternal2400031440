
export async function getStaticProps() {
  const faculty = {
    name: "Dr. Ramesh Kumar",
    email: "ramesh.kumar@example.com",
    contact: "+91 98765 43210",
    department: "Development Faculty",
  };

  return {
    props: {
      faculty,
    },
  };
}
export default function FacultyPage({ faculty }) {
  return (
    <div style={{
      maxWidth: "600px",
      margin: "0 auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    }}>
      <h1 style={{ textAlign: "center" }}>Faculty Development Details</h1>
      <div
        style={{
          background: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <p><strong>Name:</strong> {faculty.name}</p>
        <p><strong>Email:</strong> {faculty.email}</p>
        <p><strong>Contact:</strong> {faculty.contact}</p>
        <p><strong>Department:</strong> {faculty.department}</p>
      </div>
      <style jsx>{`
        @media (max-width: 480px) {
          div {
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
}
