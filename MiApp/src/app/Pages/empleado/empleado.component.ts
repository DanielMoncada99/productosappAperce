import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'; 
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { EmpleadoService } from '../../Services/empleado.service';
import { Router } from '@angular/router';
import { Empleado } from '../../Models/Empleado';


@Component({
  selector: 'app-empleado',
  standalone: true,
  imports: [MatFormFieldModule,MatInputModule,MatButtonModule,ReactiveFormsModule],
  templateUrl: './empleado.component.html',
  styleUrl: './empleado.component.css'
})
export class EmpleadoComponent implements OnInit {

  @Input('id') IdProducto! : number;
  private empleadoServicio = inject(EmpleadoService);
  public formBuild = inject(FormBuilder);

  public formEmpleado:FormGroup = this.formBuild.group({
     Nombre: ['', Validators.required],
    Categoria: ['',Validators.required],
    Precio: [0, [Validators.required, Validators.min(0.01)]] 
  });

  constructor(private router:Router){}

  ngOnInit(): void {
    if(this.IdProducto != 0){
      this.empleadoServicio.obtener(this.IdProducto).subscribe({
        next:(data) =>{
          this.formEmpleado.patchValue({
            nombreCompleto: data.nombre,
            correo:data.categoria,
            sueldo:data.precio,
          })
        },
        error:(err) =>{
          console.log(err.message)
        }
      })
    }
  }

guardar(){
  const objeto : Empleado = {
    idProducto : this.IdProducto,
    nombre: this.formEmpleado.value.Nombre,
    categoria: this.formEmpleado.value.Categoria,
    precio:this.formEmpleado.value.Precio,
  }

  if(this.IdProducto == 0){
    this.empleadoServicio.crear(objeto).subscribe({
      next:(data) =>{
        if(data.isSuccess){
          this.router.navigate(["/"]);
        }else{
          alert("Error al crear")
        }
      },
      error:(err) =>{
        console.log(err.message)
      }
    })
  }else{
    this.empleadoServicio.editar(objeto).subscribe({
      next:(data) =>{
        if(data.isSuccess){
          this.router.navigate(["/"]);
        }else{
          alert("Error al editar")
        }
      },
      error:(err) =>{
        console.log(err.message)
      }
    })
  }


}

volver(){
  this.router.navigate(["/"]);
}


}
