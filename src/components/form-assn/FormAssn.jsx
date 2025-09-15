import './FormAssn.css'
import {useForm} from 'react-hook-form'

function FormAssn(){
    //useForm hook
    let{register,handleSubmit,formState:{errors}}=useForm()

    function onFormSubmit(obj){
         console.log(obj)
    }

    return(
        <div className="container">
            <h1 className=" display-5">Registration Form</h1>
            <form className="mt-4 mx-auto w-50" onSubmit={handleSubmit(onFormSubmit)}>
                <input type="text" className="form-control mb-3" placeholder="Full Name"
                 {...register("FullName",{required:true,minLength:3})}
                />
                {errors?.FullName?.type==="required"&&<p className="text-danger">FullName is required</p>}
                {errors?.FullName?.type==="minLength"&&<p  className="text-danger">minLength should be 3</p>}

                <input type="email" className="form-control mb-3" placeholder="email"
                     {...register("email",{required:true})}
                 />
                {errors?.email?.type==="required"&&<p className="text-danger">email is required</p>}

                  <input type="password" className="form-control mb-3" placeholder="password"
                      {...register("password",{required:true,minLength:6})}
                 />
                {errors?.password?.type==="required"&&<p className="text-danger">password is required</p>}
                 {errors?.password?.type==="minLength"&&<p className="text-danger">minLength should be 6</p>}

                   <input type="password" className="form-control mb-3" placeholder="confirm password"
                      {...register("confirmpassword",{required:true,minLength:6})}
                 />
                {errors?.confirmpassword?.type==="required"&&<p className="text-danger">confirmpassword is required</p>}
                 {errors?.confirmpassword?.type==="minLength"&&<p className="text-danger">minLength should be 6</p>}

                   <input type="number" className="form-control mb-3" placeholder="age"
                    {...register("age",{required:true,min:18})}
                 />
                 {errors?.age?.type==="required"&&<p className="text-danger">age is required</p>}
                 {errors?.age?.type==="min"&&<p className="text-danger">age should be more than (or) equal to 18</p>}

                  <div className="form-check mb-3">
                  <input type="checkbox" className="form-check-input"
                     {...register("checkbox",{required:true})}
                 />
                 <label  className="form-check-label">Terms&conditions</label>
                 </div>
                 {errors?.checkbox &&<p className="text-danger">Must be checked</p>}

                 <button type="submit"className="btn btn-success">Submit</button>
            </form>
        </div>
    )
}

export default FormAssn;