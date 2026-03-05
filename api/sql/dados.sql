INSERT INTO usuarios (nome, nick, email, senha)
VALUES
("Usuario1","usuario_1","usuario1@gmail.com", "$2a$10$NHS8NcNxESPV2qoOtIluaO8pKDbyw1LOVnMf09T2Ze1fdEygeMRcC"),
("Usuario2","usuario_2","usuario2@gmail.com", "$2a$10$NHS8NcNxESPV2qoOtIluaO8pKDbyw1LOVnMf09T2Ze1fdEygeMRcC"),
("Usuario3","usuario_3","usuario3@gmail.com", "$2a$10$NHS8NcNxESPV2qoOtIluaO8pKDbyw1LOVnMf09T2Ze1fdEygeMRcC");

INSERT INTO seguidores ( usuario_id, seguidor_id)
VALUES
(1,2),
(3,1),
(1,3);

INSERT INTO publicacaoes(titulo, conteudo, autor_id)
values
("Publicacao do usuário 1", "Essa é a publicacao do usuário 1!", 1)
("Publicacao do usuário 2", "Essa é a publicacao do usuário 2!", 2)
("Publicacao do usuário 3", "Essa é a publicacao do usuário 3!", 3)

