import { Table, Button, Layout, Typography, message } from "antd";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const { Content } = Layout;
const { Title } = Typography;

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchStudents() {
      try {
        const res = await fetch("https://course.summitglobal.id/students");
        const data = await res.json();

        console.log("📦 API Response:", data);

        // pastikan hasil berupa array
        const arr = Array.isArray(data)
          ? data
          : data?.data
          ? data.data
          : [];

        setStudents(arr);
      } catch (err) {
        console.error("Fetch error:", err);
        message.error("Gagal mengambil data siswa");
      } finally {
        setLoading(false);
      }
    }

    fetchStudents();
  }, []);

  const columns = [
    { title: "Nama", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Aksi",
      key: "aksi",
      render: (_, record) => (
        <Button
          type="primary"
          onClick={() => {
            const id = record.id || record._id || record.studentId;
            if (!id) {
              message.error("ID siswa tidak ditemukan");
              return;
            }
            router.push(`/students/${id}`);
          }}
        >
          Lihat Detail
        </Button>
      ),
    },
  ];

  return (
    <Layout style={{ padding: 24 }}>
      <Content>
        <Title level={2}>Daftar Siswa</Title>
        <Table
          rowKey={(record) => record.id || record._id || record.studentId || record.name}
          columns={columns}
          dataSource={students}
          loading={loading}
          bordered
        />
      </Content>
    </Layout>
  );
}
