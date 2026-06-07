import { Layout } from 'antd';
import { BookOutlined } from '@ant-design/icons';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import CardCustom from '@/shared/components/card/CardCustom';

const { Content } = Layout;

const AuthLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const initialRole = searchParams.get('role') === 'parent' ? 'parent' : 'admin';

  const [activeRole, setActiveRole] = useState<'admin' | 'parent'>(initialRole);
  const activeTab = location.pathname.endsWith('/register') ? 'register' : 'login';

  return (
    <Layout className="min-h-screen bg-[#eef4ff]">
      <Content className="grid min-h-screen place-items-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[28px] bg-white shadow-md">
              <BookOutlined className="text-2xl text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">YOEDU</h1>
            <p className="mt-2 text-sm text-slate-500">Hệ thống quản lý trung tâm đào tạo</p>
          </div>

          <div className="mb-4 rounded-[32px] bg-white p-1 shadow-sm">
            <button
              type="button"
              className={`inline-flex w-1/2 items-center justify-center rounded-[28px] px-4 py-3 text-sm font-semibold transition ${
                activeRole === 'admin'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-transparent text-slate-600 hover:text-slate-900'
              }`}
              onClick={() => {
                const params = new URLSearchParams(location.search);
                params.set('role', 'admin');
                navigate({ pathname: location.pathname, search: `?${params.toString()}` }, { replace: true });
                setActiveRole('admin');
              }}
            >
              Quản trị viên
            </button>
            <button
              type="button"
              className={`inline-flex w-1/2 items-center justify-center rounded-[28px] px-4 py-3 text-sm font-semibold transition ${
                activeRole === 'parent'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-transparent text-slate-600 hover:text-slate-900'
              }`}
              onClick={() => {
                const params = new URLSearchParams(location.search);
                params.set('role', 'parent');
                navigate({ pathname: location.pathname, search: `?${params.toString()}` }, { replace: true });
                setActiveRole('parent');
              }}
            >
              Phụ huynh
            </button>
          </div>

          <CardCustom className="overflow-hidden border-0 shadow-2xl">
            <div className="bg-slate-50 px-6 py-5 sm:px-8">
              <div className="flex rounded-full border border-slate-200 bg-white p-1">
                <Link
                  to="/auth/login"
                  className={`flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold transition ${
                    activeTab === 'login'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/auth/register"
                  className={`flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold transition ${
                    activeTab === 'register'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Đăng ký
                </Link>
              </div>
            </div>

            <div className="px-6 pb-8 pt-4 sm:px-8">
              <Outlet />
              <div className="mt-8 text-center">
                <span className="text-xs text-slate-400">
                  Phiên bản demo - Nhập bất kỳ để đăng nhập
                </span>
              </div>
            </div>
          </CardCustom>
        </div>
      </Content>
    </Layout>
  );
};

export default AuthLayout;
