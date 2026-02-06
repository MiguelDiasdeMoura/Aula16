import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuariosService } from '../../service/usuarios';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  constructor(private service: UsuariosService) {}
  ngOnInit(): void {
    this.carregar();
  }
  usuarios: any[] = [];
  usuario: any = {nome: '', email: ''};
  editando= false;
  carregar() {
    this.service.listar().subscribe(res =>{ 
      this.usuarios = res;

    })
  }
  salvar(){
    if(this.editando){
      this.service.atualizar(this.usuario).subscribe(()=>{
        this.cancelar();
        this.carregar();  
      });
    }else{
      this.service.adicionar(this.usuario).subscribe(()=>{
        this.usuario = {nome: '', email: ''};
        this.carregar();
      });
    }
  }
  
  editar(u: any){

    this.usuario = {...u};
    this.editando = true;
  }

  excluir(id: number){
    this.service.excluir(id).subscribe(()=>{
      this.carregar();
    });
  }
  cancelar(){
    this.usuario = {nome: '', email: ''};
    this.editando = false;
  }
}