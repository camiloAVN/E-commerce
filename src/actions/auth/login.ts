'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

export async function login(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    // Extraer datos del formulario
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // Intentar hacer login
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    return 'Success';


  } catch (error) {
    if (error instanceof AuthError) {

      switch (error.type) {
        case 'CredentialsSignin':
          return 'Credenciales inválidas';
        default:
          return 'Algo salió mal';
      }
    }
    
    // Si no es un AuthError, re-lanzar para que Next.js maneje la redirección
    throw error;
  }
}

export const loginData = async(email:string, password: string) =>{
  try {
    await signIn('crendentials',{email, password});

    return{ok: true};
    
  } catch (error) {
    console.log(error)

    return{
      ok:false,
      message: 'No se pudo iniciar sesion'
    }
    
  }

}