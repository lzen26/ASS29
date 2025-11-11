import { Card, Button, Layout, Typography, message } from "antd";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const { Content } = Layout;
const { Title } = Typography;

export default function StudentDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [student, setStudent] = useState(null);

  useEffect(() => {
    if (!id) return;

    async function fetchStudent() {
      try {
        const res = await fetch(`https://course.summitglobal.id/students/${id}`);
        const data = await res.json();

        console.log("🎯 Detail Response:", data);

        const obj = Array.isArray(data) ? data[0] : data;
        setStudent(obj);
      } catch (err) {
        console.error("Error fetching student detail:", err);
        message.error("Gagal mengambil data detail siswa");
      }
    }

    fetchStudent();
  }, [id]);

  if (!student) {
    return <p style={{ padding: 24 }}>Memuat data siswa...</p>;
  }

  return (
    <Layout style={{ padding: 24 }}>
      <Content>
        <Title level={2}>Detail Siswa</Title>
        <Card title={student.name || "Tanpa Nama"} style={{ width: 400 }}>
          <p><strong>Email:</strong> {student.email || "-"}</p>
          <p><strong>Alamat:</strong> {student.address || "-"}</p>
          <Button onClick={() => router.push("/students")}>Kembali</Button>
        </Card>
      </Content>
    </Layout>
  );
}
