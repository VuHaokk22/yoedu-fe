import { Button, Form } from 'antd';

import { Link, useNavigate, useLocation } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '@/app/redux/hooks';

import { FormFieldType } from '@/shared/types/form-field-type';
import { loginFormFields } from '@/features/auth/constants/login-form-fields';
import { loginThunk } from '@/features/auth/store/auth-thunk';
import { getMeThunk } from '@/features/auth/store/auth-thunk';
import { useNotification } from '@/shared/hooks/useNotification';
import InputPasswordCustom from '@/shared/components/input/InputPasswordCustom';
import InputCustom from '@/shared/components/input/InputCustom';

type LoginFormValues = {
  email: string;
  password: string;
};

export const LoginPage = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const { showNotification } = useNotification();

  const navigate = useNavigate();
  const location = useLocation();

  const [form] = Form.useForm<LoginFormValues>();

  const onFinish = async (values: LoginFormValues) => {
    try {
      await dispatch(
        loginThunk({
          email: values.email,
          password: values.password,
        }),
      ).unwrap();

      // fetch current user to make role-based redirect decision
      const params = new URLSearchParams(location.search);
      const uiRole = params.get('role');
      const user = await dispatch(getMeThunk()).unwrap();

      showNotification(
        'success',
        'Đăng nhập thành công',
        'Bạn đã đăng nhập thành công. Vui lòng tiếp tục sử dụng hệ thống.',
      );

      if (uiRole === 'parent') {
        navigate('/parent', { replace: true });
      } else if (user?.role === 'ADMIN') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (error: any) {
      showNotification('error', 'Đăng nhập thất bại', error || 'Đã xảy ra lỗi. Vui lòng thử lại.');
    }
  };

  return (
    <div>
      <div className="mb-6 text-center">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Đăng nhập</h1>
        <p className="text-sm text-slate-500">Nhập thông tin tài khoản để tiếp tục</p>
      </div>

      <Form form={form} layout="vertical" autoComplete="off" onFinish={onFinish}>
        {loginFormFields.map((field) => (
          <Form.Item key={field.name} name={field.name} rules={field.rules}>
            {(() => {
              switch (field.type) {
                case FormFieldType.InputPassword:
                  return (
                    <InputPasswordCustom placeholder={field.placeholder} prefix={<field.icon />} />
                  );
                case FormFieldType.Input:
                default:
                  return <InputCustom placeholder={field.placeholder} prefix={<field.icon />} />;
              }
            })()}
          </Form.Item>
        ))}

        <div className="mb-6 flex items-center justify-end">
          <Link to="/auth/forgot-password" className="text-sm text-blue-600 hover:text-blue-500">
            Quên mật khẩu?
          </Link>
        </div>

        <Form.Item className="mb-4">
          <Button loading={loading} htmlType="submit" type="primary" block size="large" className="rounded-[18px]">
            Đăng nhập
          </Button>
        </Form.Item>
      </Form>

      <div className="mt-4 text-center">
        <span className="text-slate-500">Chưa có tài khoản? </span>
        <Link to="/auth/register" className="font-medium text-blue-600 hover:text-blue-500">
          Đăng ký ngay
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
