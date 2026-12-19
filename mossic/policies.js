const languages = {
en: ["English","Privacy Policy for Mossic","Terms of Service for Mossic","Updated","Effective","Information we process|Permissions|Storage and retention|Third-party services|Your choices and rights|Children|Changes|Contact","Service|Acceptable use|Intellectual property|Local data|Third parties|Responsibility|Privacy|Disputes"],
zh: ["中文","Mossic 隐私政策","Mossic 服务条款","更新日期","生效日期","我们处理的信息|权限|存储与保留|第三方服务|你的选择与权利|未成年人|政策更新|联系我们","服务内容|使用规则|知识产权|本地数据|第三方服务|责任|隐私|争议解决"],
es: ["Español","Política de privacidad de Mossic","Términos de servicio de Mossic","Actualizado","Vigente","Información que tratamos|Permisos|Almacenamiento y conservación|Servicios de terceros|Tus opciones y derechos|Menores|Cambios|Contacto","Servicio|Uso permitido|Propiedad intelectual|Datos locales|Terceros|Responsabilidad|Privacidad|Disputas"],
ja: ["日本語","Mossic プライバシーポリシー","Mossic 利用規約","更新日","発効日","取り扱う情報|権限|保存と保持|第三者サービス|選択と権利|未成年者|変更|お問い合わせ","サービス|利用上のルール|知的財産|ローカルデータ|第三者|責任|プライバシー|紛争"],
ko: ["한국어","Mossic 개인정보 처리방침","Mossic 서비스 이용약관","갱신일","시행일","처리하는 정보|권한|저장 및 보유|제3자 서비스|선택과 권리|미성년자|변경|문의","서비스|이용 규칙|지식재산|로컬 데이터|제3자|책임|개인정보|분쟁"],
fr: ["Français","Politique de confidentialité de Mossic","Conditions d’utilisation de Mossic","Mise à jour","Entrée en vigueur","Informations traitées|Autorisations|Stockage et conservation|Services tiers|Vos choix et droits|Mineurs|Modifications|Contact","Service|Utilisation autorisée|Propriété intellectuelle|Données locales|Tiers|Responsabilité|Confidentialité|Litiges"],
de: ["Deutsch","Datenschutzerklärung für Mossic","Nutzungsbedingungen für Mossic","Aktualisiert","Gültig ab","Verarbeitete Informationen|Berechtigungen|Speicherung und Aufbewahrung|Drittdienste|Ihre Rechte und Optionen|Minderjährige|Änderungen|Kontakt","Dienst|Nutzungsregeln|Geistiges Eigentum|Lokale Daten|Dritte|Haftung|Datenschutz|Streitigkeiten"],
ru: ["Русский","Политика конфиденциальности Mossic","Условия использования Mossic","Обновлено","Вступает в силу","Обрабатываемые данные|Разрешения|Хранение|Сторонние сервисы|Ваши права|Несовершеннолетние|Изменения|Контакты","Сервис|Правила использования|Интеллектуальная собственность|Локальные данные|Третьи лица|Ответственность|Конфиденциальность|Споры"],
pt: ["Português","Política de privacidade do Mossic","Termos de serviço do Mossic","Atualizado","Vigência","Informações tratadas|Permissões|Armazenamento e retenção|Serviços de terceiros|Seus direitos|Menores|Alterações|Contato","Serviço|Regras de uso|Propriedade intelectual|Dados locais|Terceiros|Responsabilidade|Privacidade|Disputas"],
it: ["Italiano","Informativa sulla privacy di Mossic","Termini di servizio di Mossic","Aggiornato","In vigore","Dati trattati|Permessi|Conservazione|Servizi di terzi|Diritti e scelte|Minori|Modifiche|Contatti","Servizio|Regole d’uso|Proprietà intellettuale|Dati locali|Terzi|Responsabilità|Privacy|Controversie"],
ar: ["العربية","سياسة خصوصية Mossic","شروط خدمة Mossic","تاريخ التحديث","تاريخ السريان","المعلومات المعالجة|الأذونات|التخزين والاحتفاظ|خدمات الطرف الثالث|حقوقك وخياراتك|القاصرون|التغييرات|التواصل","الخدمة|قواعد الاستخدام|الملكية الفكرية|البيانات المحلية|أطراف ثالثة|المسؤولية|الخصوصية|النزاعات"],
hi: ["हिन्दी","Mossic गोपनीयता नीति","Mossic सेवा की शर्तें","अद्यतन","प्रभावी","प्रसंस्कृत जानकारी|अनुमतियाँ|संग्रहण और अवधि|तृतीय पक्ष सेवाएँ|आपके अधिकार|नाबालिग|बदलाव|संपर्क","सेवा|उपयोग के नियम|बौद्धिक संपदा|स्थानीय डेटा|तृतीय पक्ष|जिम्मेदारी|गोपनीयता|विवाद"]
};
const body = {
en: [[
"Selected audio, tags, artwork and lyrics are read for playback. Favorites, playlists, history, queues, notes and settings are stored locally. Network imports and embedded playback contact the selected service, which may receive your IP address and playback interactions. Backups may contain library records.",
"File access lets you select or scan authorized folders. You can refuse or revoke access in system settings. System media controls may display track information.",
"Library records remain on your device until deleted or app data is cleared. Exported backups are managed by you. Platform backup settings may affect retention.",
"YouTube, Twitch and TikTok provide embedded content under their own policies. Opening their players connects to their services. Local playback can be used independently.",
"You can edit or delete library records and manage permissions. Contact us to request access, correction, deletion or other rights available under applicable law.",
"Minors should use the app with guardian guidance. Guardians may contact us about personal information.",
"We may update this policy as features or laws change. We will notify you of material changes and obtain consent where required.",
"Operator and contact details are pending verification. Replace the placeholders before publication."
], [
"Mossic provides local music playback, library organization, lyrics, playlists and backups. Network features depend on third-party availability.",
"Use content you have rights to use. Do not infringe others’ rights or use the app unlawfully. Follow applicable platform rules.",
"The app and its marks belong to their respective owners. You retain your rights in your content. Third-party content belongs to its rights holders.",
"Keep backups of important records and original audio. Clearing app data or uninstalling may remove local data.",
"Third-party players and websites are governed by their providers’ terms and availability.",
"Features may change for maintenance or legal reasons. Liability is limited only to the extent permitted by law. Mandatory consumer rights remain unaffected.",
"See the Mossic Privacy Policy for information about data processing.",
"Applicable law and operator details must be confirmed before publication. Parties may seek an amicable resolution or use courts with lawful jurisdiction."
]],
zh: [[
"应用读取所选音频、标签、封面和歌词以供播放。收藏、歌单、历史、队列、笔记及设置保存在本地。网络导入和嵌入播放会连接所选服务，可能向其传送 IP 地址及播放交互信息。备份可能包含曲库记录。",
"文件权限用于选择或扫描授权目录。你可拒绝授权或在系统设置撤销权限。系统媒体控制可能显示曲目信息。",
"曲库记录保留在设备上，直至删除或清除应用数据。导出的备份由你管理。系统备份设置可能影响保留期限。",
"YouTube、Twitch 和 TikTok 按各自政策提供嵌入内容。打开播放器会连接其服务。你可以独立使用本地播放。",
"你可以编辑或删除曲库记录并管理权限。若需行使查阅、更正、删除等法定权利，请联系我们。",
"未成年人应在监护人指导下使用。监护人可联系我们咨询个人信息处理。",
"功能或法律变化时我们可能更新政策。重大变更将予以提示，并在法律要求时取得同意。",
"运营者及联系方式尚待确认，发布前请填写真实信息。"
], [
"Mossic 提供本地音乐播放、曲库整理、歌词、歌单和备份。网络功能依赖第三方服务。",
"请使用你有权使用的内容，遵守法律及平台规则，勿侵犯他人权益。",
"应用及标识归相应权利人所有。你保留自身内容的权利。第三方内容归其权利人所有。",
"请备份重要记录和原始音频。清除数据或卸载可能删除本地数据。",
"第三方播放器及网站适用其提供方的条款，服务可用性由其决定。",
"我们可能因维护或法律要求调整功能。责任限制仅在法律允许范围内适用，消费者法定权利不受影响。",
"个人信息处理方式请参阅 Mossic 隐私政策。",
"发布前需确认适用法律和运营者信息。双方可协商解决争议，或向有管辖权的法院起诉。"
]],
es: [[
"Se leen audio, etiquetas, carátulas y letras seleccionados para reproducirlos. Favoritos, listas, historial, colas, notas y ajustes se guardan localmente. Las importaciones y reproductores en línea contactan con el servicio elegido, que puede recibir tu IP e interacciones. Las copias pueden incluir registros de la biblioteca.",
"El acceso a archivos permite seleccionar o explorar carpetas autorizadas. Puedes denegarlo o revocarlo en ajustes. Los controles del sistema pueden mostrar datos de pistas.",
"Los registros permanecen en el dispositivo hasta su eliminación. Tú gestionas las copias exportadas. Las copias del sistema pueden afectar a la conservación.",
"YouTube, Twitch y TikTok ofrecen contenido según sus políticas. Abrir sus reproductores conecta con sus servicios. La reproducción local funciona de forma independiente.",
"Puedes editar o borrar registros y gestionar permisos. Contáctanos para solicitar acceso, rectificación, eliminación u otros derechos legales.",
"Los menores deben usar la aplicación con orientación de sus tutores, que pueden contactarnos sobre datos personales.",
"Podemos actualizar esta política por cambios legales o funcionales. Avisaremos de cambios importantes y pediremos consentimiento cuando sea obligatorio.",
"Los datos del operador y contacto deben confirmarse antes de publicar."
],[
"Mossic ofrece reproducción local, biblioteca, letras, listas y copias. Las funciones de red dependen de terceros.",
"Utiliza contenido autorizado y respeta la ley y las reglas de las plataformas. No vulneres derechos ajenos.",
"La aplicación y sus marcas pertenecen a sus titulares. Conservas tus derechos sobre tu contenido. El contenido ajeno pertenece a sus titulares.",
"Guarda copias de registros y audios originales. Desinstalar o borrar datos puede eliminar datos locales.",
"Los reproductores y sitios externos se rigen por las condiciones de sus proveedores.",
"Las funciones pueden cambiar por mantenimiento o motivos legales. La responsabilidad se limita según la ley, sin afectar derechos obligatorios del consumidor.",
"Consulta la política de privacidad de Mossic sobre el tratamiento de datos.",
"Se debe confirmar la ley aplicable y el operador. Las partes pueden negociar o acudir a tribunales competentes."
]],
ja: [[
"選択した音声、タグ、画像、歌詞を再生のために読み取ります。お気に入り、プレイリスト、履歴、キュー、メモ、設定は端末に保存します。ネット経由の取り込みや埋め込み再生では、相手先に IP アドレスや操作情報が伝わる場合があります。バックアップにはライブラリ情報が含まれます。",
"ファイル権限は選択や許可されたフォルダの確認に使用します。設定で拒否や取り消しができます。システムの操作画面に曲情報が表示される場合があります。",
"記録は削除するまで端末に残ります。書き出したバックアップはご自身で管理してください。システムのバックアップ設定が保存に影響する場合があります。",
"YouTube、Twitch、TikTok の埋め込みには各社の方針が適用されます。プレーヤーを開くと各サービスに接続します。ローカル再生は単独で利用できます。",
"記録の編集や削除、権限管理ができます。法令に基づく開示、訂正、削除等の請求はお問い合わせください。",
"未成年者は保護者の指導のもとで利用してください。個人情報について保護者はお問い合わせいただけます。",
"機能や法律の変更に伴い更新する場合があります。重要な変更を通知し、必要に応じ同意を取得します。",
"運営者と連絡先は公開前に確認が必要です。"
],[
"Mossic はローカル再生、曲の整理、歌詞、プレイリスト、バックアップを提供します。ネット機能は第三者サービスに依存します。",
"利用権限のあるコンテンツを使用し、法律とプラットフォームの規則を守ってください。他者の権利を侵害しないでください。",
"アプリと標章は各権利者に帰属します。ご自身のコンテンツの権利は保持されます。第三者のコンテンツは各権利者に帰属します。",
"重要な記録と元の音声をバックアップしてください。削除やアンインストールで端末のデータが失われる場合があります。",
"外部プレーヤーやサイトには提供者の規約が適用されます。",
"保守や法令対応で機能が変わる場合があります。責任の制限は法令の許す範囲に限られ、消費者の法定権利を妨げません。",
"情報の取り扱いは Mossic プライバシーポリシーをご覧ください。",
"適用法と運営者は公開前に確認します。協議または管轄裁判所で解決できます。"
]],
ko: [[
"선택한 오디오, 태그, 표지와 가사를 재생을 위해 읽습니다. 즐겨찾기, 재생목록, 기록, 대기열, 메모와 설정은 기기에 저장됩니다. 온라인 가져오기와 삽입 재생 시 해당 서비스에 IP 주소와 재생 활동이 전달될 수 있습니다. 백업에는 라이브러리 기록이 포함될 수 있습니다.",
"파일 권한은 파일 선택과 허용된 폴더 검색에 사용됩니다. 설정에서 거부하거나 철회할 수 있습니다. 시스템 제어 화면에 곡 정보가 표시될 수 있습니다.",
"기록은 삭제할 때까지 기기에 남습니다. 내보낸 백업은 직접 관리하세요. 시스템 백업 설정이 보유 기간에 영향을 줄 수 있습니다.",
"YouTube, Twitch, TikTok 콘텐츠에는 각 서비스의 정책이 적용됩니다. 플레이어를 열면 해당 서비스에 연결됩니다. 로컬 재생은 독립적으로 이용할 수 있습니다.",
"기록을 편집하거나 삭제하고 권한을 관리할 수 있습니다. 법에 따른 열람, 정정, 삭제 요청은 문의해 주세요.",
"미성년자는 보호자의 지도 아래 이용하세요. 보호자는 개인정보에 관해 문의할 수 있습니다.",
"기능이나 법률 변경에 따라 정책을 갱신할 수 있습니다. 중요한 변경을 알리고 필요한 경우 동의를 받습니다.",
"운영자와 연락처는 게시 전에 확인해야 합니다."
],[
"Mossic은 로컬 재생, 라이브러리 정리, 가사, 재생목록과 백업을 제공합니다. 네트워크 기능은 외부 서비스에 의존합니다.",
"사용 권한이 있는 콘텐츠를 사용하고 법률과 플랫폼 규칙을 준수하세요. 타인의 권리를 침해하지 마세요.",
"앱과 표장은 해당 권리자에게 속합니다. 자신의 콘텐츠에 대한 권리는 유지됩니다. 제3자 콘텐츠는 각 권리자의 소유입니다.",
"중요한 기록과 원본 오디오를 백업하세요. 데이터 삭제나 앱 제거로 로컬 데이터가 사라질 수 있습니다.",
"외부 플레이어와 사이트에는 제공자의 약관이 적용됩니다.",
"유지보수나 법적 사유로 기능이 변경될 수 있습니다. 책임 제한은 법이 허용하는 범위에 한하며 소비자의 법적 권리는 유지됩니다.",
"데이터 처리에 관해서는 Mossic 개인정보 처리방침을 참조하세요.",
"준거법과 운영자는 게시 전에 확인해야 합니다. 협의 또는 관할 법원을 통해 분쟁을 해결할 수 있습니다."
]],
fr: [[
"Les fichiers audio, métadonnées, illustrations et paroles choisis sont lus pour la lecture. Favoris, listes, historique, files, notes et réglages restent sur l’appareil. Les services en ligne contactés peuvent recevoir votre adresse IP et vos interactions. Les sauvegardes peuvent contenir des données de bibliothèque.",
"L’accès aux fichiers permet de sélectionner et parcourir les dossiers autorisés. Vous pouvez le refuser ou le révoquer dans les réglages. Les commandes système peuvent afficher les titres.",
"Les données restent sur l’appareil jusqu’à leur suppression. Vous gérez les sauvegardes exportées. Les réglages de sauvegarde du système peuvent affecter leur conservation.",
"YouTube, Twitch et TikTok appliquent leurs propres politiques. Ouvrir leurs lecteurs connecte leurs services. La lecture locale fonctionne indépendamment.",
"Vous pouvez modifier ou supprimer les données et gérer les autorisations. Contactez-nous pour exercer vos droits légaux d’accès, de rectification ou d’effacement.",
"Les mineurs doivent être accompagnés par leurs responsables. Ceux-ci peuvent nous contacter au sujet des données personnelles.",
"Nous pouvons modifier cette politique selon les fonctionnalités ou la loi. Les changements importants seront signalés et le consentement recueilli si nécessaire.",
"Les coordonnées de l’opérateur doivent être confirmées avant publication."
],[
"Mossic propose lecture locale, bibliothèque, paroles, listes et sauvegardes. Les fonctions réseau dépendent de tiers.",
"Utilisez des contenus autorisés et respectez la loi et les règles des plateformes. Respectez les droits d’autrui.",
"L’application et ses marques appartiennent à leurs titulaires. Vous conservez vos droits sur vos contenus. Les contenus tiers appartiennent à leurs titulaires.",
"Sauvegardez vos données et fichiers audio originaux. Une désinstallation ou suppression peut effacer les données locales.",
"Les lecteurs et sites tiers suivent les conditions de leurs fournisseurs.",
"Les fonctions peuvent évoluer pour maintenance ou raisons légales. La responsabilité est limitée dans les limites légales. Les droits impératifs des consommateurs demeurent.",
"Consultez la politique de confidentialité de Mossic.",
"La loi applicable et l’opérateur doivent être confirmés. Un accord amiable ou un tribunal compétent peut résoudre les litiges."
]],
de: [[
"Ausgewählte Audiodateien, Metadaten, Bilder und Texte werden zur Wiedergabe gelesen. Favoriten, Listen, Verlauf, Warteschlangen, Notizen und Einstellungen bleiben lokal. Online-Dienste können IP-Adresse und Wiedergabeaktionen erhalten. Sicherungen können Bibliotheksdaten enthalten.",
"Dateizugriff dient der Auswahl und Prüfung freigegebener Ordner. Sie können ihn in den Einstellungen verweigern oder widerrufen. Systemsteuerungen können Titeldaten anzeigen.",
"Einträge bleiben bis zur Löschung auf dem Gerät. Exportierte Sicherungen verwalten Sie selbst. Systemeinstellungen zur Sicherung können die Aufbewahrung beeinflussen.",
"YouTube, Twitch und TikTok haben eigene Richtlinien. Beim Öffnen ihrer Player wird eine Verbindung hergestellt. Lokale Wiedergabe ist unabhängig nutzbar.",
"Sie können Einträge bearbeiten oder löschen und Berechtigungen verwalten. Für gesetzliche Auskunfts-, Berichtigungs- oder Löschungsrechte kontaktieren Sie uns.",
"Minderjährige sollten die App unter Aufsicht nutzen. Sorgeberechtigte können uns zu personenbezogenen Daten kontaktieren.",
"Wir können diese Richtlinie bei Änderungen der Funktionen oder Gesetze aktualisieren. Wesentliche Änderungen werden mitgeteilt. Erforderliche Einwilligungen werden eingeholt.",
"Betreiber und Kontakt müssen vor Veröffentlichung bestätigt werden."
],[
"Mossic bietet lokale Wiedergabe, Bibliothek, Liedtexte, Listen und Sicherungen. Netzwerkfunktionen hängen von Dritten ab.",
"Nutzen Sie berechtigte Inhalte und beachten Sie Gesetze und Plattformregeln. Verletzen Sie keine Rechte anderer.",
"App und Marken gehören den jeweiligen Rechteinhabern. Ihre Rechte an eigenen Inhalten bleiben bestehen. Fremde Inhalte gehören ihren Rechteinhabern.",
"Sichern Sie wichtige Daten und Originaldateien. Deinstallation oder Datenlöschung kann lokale Daten entfernen.",
"Für externe Player und Websites gelten die Bedingungen ihrer Anbieter.",
"Funktionen können aus Wartungs- oder Rechtsgründen geändert werden. Haftung wird nur im gesetzlich zulässigen Umfang beschränkt. Zwingende Verbraucherrechte bleiben bestehen.",
"Informationen zur Datenverarbeitung finden Sie in der Mossic-Datenschutzerklärung.",
"Anwendbares Recht und Betreiber sind vor Veröffentlichung zu bestätigen. Streitigkeiten können einvernehmlich oder vor zuständigen Gerichten beigelegt werden."
]],
ru: [[
"Выбранные аудиофайлы, теги, обложки и тексты читаются для воспроизведения. Избранное, списки, история, очереди, заметки и настройки хранятся локально. Сетевые сервисы могут получать IP-адрес и данные взаимодействия. Резервные копии могут содержать записи библиотеки.",
"Доступ к файлам нужен для выбора и проверки разрешённых папок. Вы можете отказать или отозвать разрешение в настройках. Системные элементы управления могут показывать сведения о треке.",
"Записи остаются на устройстве до удаления. Экспортированными копиями вы управляете сами. Настройки системного резервирования могут влиять на хранение.",
"YouTube, Twitch и TikTok применяют свои правила. Открытие плееров подключает их сервисы. Локальное воспроизведение доступно отдельно.",
"Вы можете редактировать и удалять записи и управлять разрешениями. Обратитесь к нам для реализации законных прав на доступ, исправление или удаление.",
"Несовершеннолетним следует пользоваться приложением под присмотром. Опекуны могут обратиться к нам по вопросам данных.",
"Мы можем обновлять политику при изменении функций или законов. О важных изменениях сообщим и при необходимости получим согласие.",
"Оператора и контакты необходимо подтвердить перед публикацией."
],[
"Mossic предоставляет локальное воспроизведение, библиотеку, тексты, списки и копии. Сетевые функции зависят от третьих лиц.",
"Используйте разрешённые материалы, соблюдайте законы и правила платформ. Не нарушайте чужие права.",
"Приложение и знаки принадлежат правообладателям. Ваши права на свои материалы сохраняются. Чужие материалы принадлежат их владельцам.",
"Сохраняйте копии записей и оригинальных файлов. Удаление приложения или данных может уничтожить локальные данные.",
"К внешним плеерам и сайтам применяются условия их поставщиков.",
"Функции могут меняться по техническим или правовым причинам. Ответственность ограничена в рамках закона. Обязательные права потребителей сохраняются.",
"Обработка данных описана в политике конфиденциальности Mossic.",
"Применимое право и оператора нужно подтвердить. Споры можно решать переговорами или в компетентном суде."
]],
pt: [[
"Áudio, etiquetas, capas e letras selecionados são lidos para reprodução. Favoritos, listas, histórico, filas, notas e ajustes ficam no dispositivo. Serviços online podem receber seu IP e interações. Backups podem conter registros da biblioteca.",
"O acesso a arquivos permite selecionar e verificar pastas autorizadas. Você pode recusá-lo ou revogá-lo nas configurações. Controles do sistema podem mostrar dados da faixa.",
"Os registros ficam no dispositivo até serem excluídos. Você gerencia os backups exportados. Configurações de backup do sistema podem afetar a retenção.",
"YouTube, Twitch e TikTok têm políticas próprias. Abrir seus players conecta seus serviços. A reprodução local funciona independentemente.",
"Você pode editar ou excluir registros e gerenciar permissões. Entre em contato para exercer direitos legais de acesso, correção ou exclusão.",
"Menores devem usar o aplicativo com orientação de responsáveis, que podem nos consultar sobre dados pessoais.",
"Podemos atualizar esta política por mudanças legais ou de recursos. Avisaremos sobre mudanças importantes e obteremos consentimento quando necessário.",
"Operador e contatos devem ser confirmados antes da publicação."
],[
"Mossic oferece reprodução local, biblioteca, letras, listas e backups. Recursos de rede dependem de terceiros.",
"Use conteúdo autorizado e respeite a lei e as regras das plataformas. Não viole direitos alheios.",
"O aplicativo e suas marcas pertencem aos titulares. Você mantém seus direitos sobre seu conteúdo. Conteúdo externo pertence aos respectivos titulares.",
"Faça backup de registros e áudios originais. Desinstalar ou limpar dados pode apagar dados locais.",
"Players e sites externos seguem os termos de seus provedores.",
"Recursos podem mudar por manutenção ou razões legais. A responsabilidade é limitada conforme a lei, preservando direitos obrigatórios do consumidor.",
"Consulte a política de privacidade do Mossic.",
"Lei aplicável e operador devem ser confirmados. Disputas podem ser resolvidas por acordo ou em tribunal competente."
]],
it: [[
"Audio, tag, copertine e testi selezionati sono letti per la riproduzione. Preferiti, liste, cronologia, code, note e impostazioni restano sul dispositivo. I servizi online possono ricevere IP e interazioni. I backup possono contenere dati della libreria.",
"L’accesso ai file serve a selezionare e controllare cartelle autorizzate. Puoi negarlo o revocarlo nelle impostazioni. I controlli di sistema possono mostrare dati dei brani.",
"I dati restano sul dispositivo fino alla cancellazione. Gestisci tu i backup esportati. Le impostazioni di backup del sistema possono influire sulla conservazione.",
"YouTube, Twitch e TikTok hanno proprie politiche. Aprire i loro lettori connette i servizi. La riproduzione locale è indipendente.",
"Puoi modificare o eliminare dati e gestire permessi. Contattaci per i diritti legali di accesso, rettifica o cancellazione.",
"I minori dovrebbero usare l’app con la guida dei tutori, che possono contattarci sui dati personali.",
"Possiamo aggiornare questa politica per cambiamenti funzionali o normativi. Segnaleremo modifiche importanti e chiederemo consenso quando richiesto.",
"Gestore e contatti devono essere confermati prima della pubblicazione."
],[
"Mossic offre riproduzione locale, libreria, testi, playlist e backup. Le funzioni online dipendono da terzi.",
"Usa contenuti autorizzati e rispetta leggi e regole delle piattaforme. Non violare diritti altrui.",
"L’app e i marchi appartengono ai rispettivi titolari. Conservi i diritti sui tuoi contenuti. I contenuti di terzi appartengono ai titolari.",
"Salva copie dei dati e degli audio originali. Disinstallare o cancellare dati può eliminare dati locali.",
"I lettori e siti esterni seguono i termini dei fornitori.",
"Le funzioni possono cambiare per manutenzione o legge. La responsabilità è limitata nei limiti di legge, fatti salvi i diritti obbligatori dei consumatori.",
"Consulta l’informativa sulla privacy di Mossic.",
"Legge applicabile e gestore vanno confermati. Le controversie possono essere risolte amichevolmente o dal tribunale competente."
]],
ar: [[
"تُقرأ الملفات الصوتية والوسوم والأغلفة والكلمات المختارة للتشغيل. تُحفظ المفضلة والقوائم والسجل والطوابير والملاحظات والإعدادات محليًا. قد تتلقى الخدمات المتصلة عنوان IP وتفاعلات التشغيل. قد تتضمن النسخ الاحتياطية سجلات المكتبة.",
"يتيح إذن الملفات اختيار المجلدات المصرح بها وفحصها. يمكنك رفضه أو سحبه من الإعدادات. قد تعرض أدوات النظام معلومات المقاطع.",
"تبقى السجلات على الجهاز حتى حذفها. تدير النسخ المصدرة بنفسك. قد تؤثر إعدادات النسخ الاحتياطي للنظام على الاحتفاظ.",
"لدى YouTube وTwitch وTikTok سياسات خاصة. فتح مشغلاتها يتصل بخدماتها. يمكن استخدام التشغيل المحلي بشكل مستقل.",
"يمكنك تعديل السجلات أو حذفها وإدارة الأذونات. اتصل بنا لممارسة حقوق الوصول أو التصحيح أو الحذف وفق القانون.",
"ينبغي للقاصرين الاستخدام بإرشاد أولياء الأمور. يمكن للأولياء الاتصال بنا بشأن البيانات الشخصية.",
"قد نحدث السياسة عند تغير الميزات أو القوانين. سنبلغك بالتغييرات المهمة ونحصل على الموافقة عند لزومها.",
"يجب تأكيد بيانات المشغل والاتصال قبل النشر."
],[
"يوفر Mossic التشغيل المحلي وتنظيم المكتبة والكلمات والقوائم والنسخ الاحتياطي. تعتمد ميزات الشبكة على أطراف ثالثة.",
"استخدم محتوى مصرحًا لك به والتزم بالقوانين وقواعد المنصات. احترم حقوق الآخرين.",
"التطبيق وعلاماته ملك لأصحاب الحقوق. تحتفظ بحقوق محتواك. محتوى الأطراف الأخرى ملك لأصحابه.",
"انسخ السجلات المهمة والصوت الأصلي احتياطيًا. قد يؤدي حذف البيانات أو التطبيق إلى فقد البيانات المحلية.",
"تخضع المشغلات والمواقع الخارجية لشروط مقدميها.",
"قد تتغير الميزات للصيانة أو لأسباب قانونية. تُحد المسؤولية ضمن ما يسمح به القانون مع بقاء حقوق المستهلك الإلزامية.",
"راجع سياسة خصوصية Mossic لمعرفة كيفية معالجة البيانات.",
"يجب تأكيد القانون المعمول به والمشغل قبل النشر. يمكن حل النزاعات وديًا أو أمام المحاكم المختصة."
]],
hi: [[
"चुनी गई ऑडियो, टैग, कवर और गीत के बोल चलाने के लिए पढ़े जाते हैं। पसंद, सूचियाँ, इतिहास, कतारें, नोट और सेटिंग स्थानीय रूप से सहेजे जाते हैं। ऑनलाइन सेवाओं को IP और उपयोग की जानकारी मिल सकती है। बैकअप में लाइब्रेरी के रिकॉर्ड हो सकते हैं।",
"फ़ाइल अनुमति से अधिकृत फ़ोल्डर चुने और जाँचे जाते हैं। आप सेटिंग में अनुमति रोक या वापस ले सकते हैं। सिस्टम नियंत्रण गीत की जानकारी दिखा सकते हैं।",
"रिकॉर्ड हटाए जाने तक डिवाइस पर रहते हैं। निर्यात किए गए बैकअप का प्रबंधन आप करते हैं। सिस्टम बैकअप सेटिंग संग्रहण को प्रभावित कर सकती हैं।",
"YouTube, Twitch और TikTok की अपनी नीतियाँ हैं। उनके प्लेयर खोलने पर उनकी सेवाओं से संपर्क होता है। स्थानीय प्लेबैक स्वतंत्र रूप से उपलब्ध है।",
"आप रिकॉर्ड संपादित या हटा सकते हैं और अनुमतियाँ प्रबंधित कर सकते हैं। कानूनी अधिकारों के लिए हमसे संपर्क करें।",
"नाबालिगों को अभिभावक के मार्गदर्शन में उपयोग करना चाहिए। अभिभावक व्यक्तिगत जानकारी के बारे में संपर्क कर सकते हैं।",
"सुविधाओं या कानून में बदलाव पर नीति अद्यतन हो सकती है। महत्वपूर्ण बदलाव बताए जाएँगे और आवश्यक सहमति ली जाएगी।",
"प्रकाशन से पहले संचालक और संपर्क विवरण की पुष्टि आवश्यक है।"
],[
"Mossic स्थानीय प्लेबैक, लाइब्रेरी, गीत के बोल, सूचियाँ और बैकअप प्रदान करता है। ऑनलाइन सुविधाएँ तीसरे पक्ष पर निर्भर हैं।",
"केवल अधिकृत सामग्री उपयोग करें और कानून तथा प्लेटफ़ॉर्म के नियम मानें। दूसरों के अधिकारों का सम्मान करें।",
"ऐप और चिह्न उनके अधिकार धारकों के हैं। अपनी सामग्री के अधिकार आपके पास रहते हैं। बाहरी सामग्री उसके मालिकों की है।",
"महत्वपूर्ण रिकॉर्ड और मूल ऑडियो का बैकअप रखें। डेटा हटाने या ऐप अनइंस्टॉल करने से स्थानीय डेटा मिट सकता है।",
"बाहरी प्लेयर और वेबसाइट अपने प्रदाताओं की शर्तों के अधीन हैं।",
"रखरखाव या कानूनी कारणों से सुविधाएँ बदल सकती हैं। दायित्व कानून की सीमा तक सीमित है। उपभोक्ता के अनिवार्य अधिकार सुरक्षित हैं।",
"डेटा संबंधी जानकारी के लिए Mossic की गोपनीयता नीति देखें।",
"लागू कानून और संचालक की पुष्टि शेष है। विवाद बातचीत या सक्षम न्यायालय में सुलझाए जा सकते हैं।"
]]
};
