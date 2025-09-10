import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',   // observe o "./"
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  cep: string = '';
  endereco: any = {};

  constructor(private http: HttpClient) {}

  consultarCep() {
    if (!this.cep) {
      alert('Por favor, digite um CEP!');
      return;
    }

    const cepSemHifen = this.cep.replace(/\D/g, '');
    if (cepSemHifen.length !== 8) {
      alert('CEP inválido. Digite 8 números.');
      return;
    }

    this.http.get(`https://viacep.com.br/ws/${cepSemHifen}/json/`)
      .subscribe((dados: any) => {
        if (dados.erro) {
          alert('CEP não encontrado!');
          this.endereco = {};
        } else {
          this.endereco = dados;
        }
      }, () => {
        alert('Erro de rede ao consultar o CEP.');
      });
  }
}
