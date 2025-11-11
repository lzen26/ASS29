'use client';
import { Button, Layout, Typography } from 'antd';
import { useRouter } from 'next/router';

const { Content } = Layout;
const { Title } = Typography;

export default function Home() {
  const router = useRouter();
  return (
    <Layout style={{ padding: '40px' }}>
      <Content>
        <Title level={2}>Selamat Datang di Student App</Title>
        <Button type="primary" onClick={() => router.push('/students')}>
          Lihat Daftar Siswa
        </Button>
      </Content>
    </Layout>
  );
}
