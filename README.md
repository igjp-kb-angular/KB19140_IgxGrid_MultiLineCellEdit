# IgxGrid – 複数行入力可能なセル編集を実装する

IgxGrid で、改行を含む文字列を textarea で編集できるようにするサンプルです。
標準のセル編集では、改行を入力できず、表示でも改行位置で折り返されません。
このサンプルでは、列の `igxCell` テンプレートで改行を保ったまま表示し、`igxCellEditor` テンプレートで textarea を使った編集に切り替えています。

詳しい解説は、KB 記事「[IgxGrid – 複数行入力可能なセル編集を実装する](https://kb.jp.infragistics.com/?p=19140)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): Note 列に `igxCell` と `igxCellEditor` の `ng-template` を配置しています。編集用の textarea は `[(ngModel)]` で `cell.editValue` と結び付け、`igxFocus` で編集開始時にフォーカスを当てます。
- [src/app/home/home.ts](src/app/home/home.ts): textarea にフォーカスが当たったらテキストを全選択します。textarea の keydown では Enter キーをグリッドに渡さず、改行として入力させます。Ctrl+Enter は編集の確定、Esc は編集のキャンセルになります。
- [src/app/home/home.scss](src/app/home/home.scss): 表示用の要素に `white-space: pre-wrap` を指定し、改行位置とセル幅で折り返します。textarea には `field-sizing: content` を指定し、高さを内容に合わせて伸縮させます。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
