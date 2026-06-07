import { Button, Form } from 'antd';

import { Link, useNavigate, useLocation } from 'react-router-dom';

import { FormFieldType } from '@/shared/types/form-field-type';
import { useAppSelector, useAppDispatch } from '@/app/redux/hooks';
import { registerThunk } from '@/features/auth/store/auth-thunk';
import { registerFormFields } from '@/features/auth/constants/register-form-fields';
import { useNotification } from '@/shared/hooks/useNotification';
import InputCustom from '@/shared/components/input/InputCustom';
import InputPasswordCustom from '@/shared/components/input/InputPasswordCustom';

type RegisterFormValues = {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

export const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);

  const { showNotification } = useNotification();

  const navigate = useNavigate();
  const location = useLocation();

  const [form] = Form.useForm<RegisterFormValues>();

  const onFinish = async (values: RegisterFormValues) => {
    try {
      const params = new URLSearchParams(location.search);
      const uiRole = params.get('role');

      const payload = {
        email: values.email,
        password: values.password,
        fullName: values.fullName,
        username: values.username,
        phone: values.phone,
        role: uiRole === 'parent' ? 'STUDENT' : undefined,
      };

      await dispatch(registerThunk(payload)).unwrap();

      showNotification(
        'success',
        'Đăng ký thành công',
        'Bạn đã đăng ký tài khoản thành công. Vui lòng đăng nhập để tiếp tục.',
      );

      if (params.get('role') === 'parent') {
        navigate('/auth/login?role=parent', { replace: true });
      } else {
        navigate('/auth/login', { replace: true });
      }
    } catch (error: any) {
      showNotification('error', 'Đăng ký thất bại', error || 'Đã xảy ra lỗi. Vui lòng thử lại.');
    }
  };

  return (
    <div>
      <div className="mb-6 text-center">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Đăng ký</h1>
        <p className="text-sm text-slate-500">Tạo tài khoản để bắt đầu sử dụng hệ thống</p>
      </div>

      <Form form={form} layout="vertical" autoComplete="off" onFinish={onFinish}>
        {registerFormFields.map((field) => (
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

        <Form.Item className="mb-4">
          <Button loading={loading} htmlType="submit" type="primary" block size="large" className="rounded-[18px]">
            Đăng ký
          </Button>
        </Form.Item>
      </Form>

      <div className="mt-4 text-center">
        <span className="text-slate-500">Đã có tài khoản? </span>
        <Link to="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
          Đăng nhập
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;
