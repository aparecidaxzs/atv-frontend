import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Produto } from '../../models/produto';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-detalhe-produto',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './detalhe-produto.component.html',
  styleUrl: './detalhe-produto.component.css'
})
export class DetalheProdutoComponent implements OnInit {
  produto: Produto | null = null;
  carregando = true;
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private produtoService: ProdutoService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.erro = 'Identificador de produto inválido.';
      this.carregando = false;
      return;
    }

    this.produtoService.buscarPorId(id).subscribe({
      next: (dados) => {
        this.produto = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar produto:', erro);
        this.erro = 'Não foi possível encontrar este produto.';
        this.carregando = false;
      }
    });
  }
}
