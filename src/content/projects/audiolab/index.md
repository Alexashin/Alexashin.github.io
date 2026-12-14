---
title: "AudioLab: одиннадцать аудиоплагинов"
type: "C++ и нейросети / учебный проект"
kind: audio
year: 2026
order: 10
summary: "Набор VST3 и отдельных программ: обработка, синтез, разбор голоса и ударных в ноты нейросетями прямо на компьютере."
client: "Учебный проект"
repo: "https://github.com/Alexashin/AudioLab"
stack: ["C++", "JUCE", "ONNX Runtime", "CMake", "Python"]
metrics:
  - { value: "11", label: "плагинов и отдельных программ" }
  - { value: "10", label: "из 11 проверены pluginval и REAPER" }
cover: "./01-capstone.png"
gallery:
  - { src: "./01-capstone.png", alt: "Capstone: мастеринг-цепочка", frame: desktop }
  - { src: "./02-intonaut.png", alt: "Intonaut: коррекция высоты тона", frame: desktop }
  - { src: "./03-nightjar.png", alt: "Nightjar: синтезатор", frame: desktop }
  - { src: "./04-contourline.png", alt: "Contourline: эквалайзер", frame: desktop }
  - { src: "./05-stonenave.png", alt: "Stonenave: реверберация", frame: desktop }
  - { src: "./06-obsidian-67.png", alt: "Obsidian 67: компрессор", frame: desktop }
  - { src: "./07-lantern-opto.png", alt: "Lantern Opto: оптический компрессор", frame: desktop }
  - { src: "./08-gatewarden.png", alt: "Gatewarden: шумовой гейт", frame: desktop }
  - { src: "./09-tidebend.png", alt: "Tidebend: модуляция высоты", frame: desktop }
  - { src: "./10-loosehand.png", alt: "Loosehand: очеловечивание MIDI", frame: desktop }
  - { src: "./11-cratekeeper.png", alt: "Cratekeeper: библиотека сэмплов", frame: desktop }
---

## Что это
Компрессоры, эквалайзер, гейт, ревербератор, коррекция высоты тона, синтезатор, мастеринг, работа с MIDI и библиотека сэмплов.

## Что интересного
- Нейросети запускаются локально через ONNX Runtime: голос переводится в ноты, ударные из файла разбираются по барабанам.
- Сеть для ударных обучена на открытом наборе E-GMD.
- Сборки и описание всех плагинов выложены в релизах на GitHub. Исходный код не публикуется.

## Ограничения
Только Windows x64, файлы не подписаны. В Cubase и на слух не проверялось.
