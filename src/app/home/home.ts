import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgxFocusDirective } from '@infragistics/igniteui-angular/directives';
import {
  IgxCellEditorTemplateDirective,
  IgxCellTemplateDirective,
  IgxColumnComponent,
} from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    IgxGridComponent,
    IgxColumnComponent,
    IgxCellTemplateDirective,
    IgxCellEditorTemplateDirective,
    IgxFocusDirective,
  ],
})
export class Home {
  protected readonly sampleData = signal([
    {
      id: 1,
      name: '山田 太郎',
      country: '日本',
      age: 37,
      note: '電話で問い合わせあり。\n折り返しの連絡が必要。\n担当: 佐藤',
    },
    {
      id: 2,
      name: '佐藤 花子',
      country: 'アメリカ',
      age: 32,
      note: '見積書を送付済み。\r\n来週、回答をいただく予定。',
    },
    {
      id: 3,
      name: '鈴木 一郎',
      country: 'イギリス',
      age: 25,
      note: '初回訪問済み。\n次回はデモを実施。\r\n資料を準備すること。',
    },
    {
      id: 4,
      name: '田中 美咲',
      country: 'フランス',
      age: 20,
      note: '展示会で名刺交換をした方。製品カタログを郵送し、後日あらためて詳しく説明する場を設けられるよう、日程を調整している。',
    },
    {
      id: 5,
      name: '高橋 健太',
      country: 'ドイツ',
      age: 41,
      note: '4/1 初回問い合わせ\n4/3 資料送付\r\n4/10 オンライン面談\n4/15 見積書提出\r\n4/20 受注\n4/25 納品',
    },
    {
      id: 6,
      name: '伊藤 さくら',
      country: '韓国',
      age: 29,
      note: '要確認事項:\n  ・契約更新の時期\n  ・請求先の変更\n\n以上',
    },
  ]);

  // 編集中のキー操作 = Enter は改行、Ctrl+Enter は編集確定
  protected onEditorKeyDown(e: KeyboardEvent) {
    // Enter はグリッドに渡さず改行として入力させる。Ctrl+Enter はグリッドに渡して編集を確定させる
    if (e.key === 'Enter' && !e.ctrlKey) e.stopPropagation();
  }

  // 編集開始時に igxFocus によって textarea にフォーカスが当たったら、テキストを全選択する
  protected onEditorFocus(e: FocusEvent) {
    (e.target as HTMLTextAreaElement).select();
  }
}
