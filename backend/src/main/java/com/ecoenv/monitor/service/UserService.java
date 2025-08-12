package com.ecoenv.monitor.service;

import com.ecoenv.monitor.model.User;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.time.Instant;

@Service
public class UserService {
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String dataFilePath = "backend/src/main/resources/data/users.json";

    public List<User> getAllUsers() {
        try {
            Map<String, Object> data = objectMapper.readValue(new File(dataFilePath), new TypeReference<Map<String, Object>>() {});
            List<User> users = objectMapper.convertValue(data.get("users"), new TypeReference<List<User>>() {});
            return users;
        } catch (IOException e) {
            throw new RuntimeException("读取用户数据失败", e);
        }
    }

    public Optional<User> getUserById(String id) {
        return getAllUsers().stream()
                .filter(user -> user.getId().equals(id))
                .findFirst();
    }

    public User createUser(User user) {
        try {
            user.setId("user_" + UUID.randomUUID().toString().substring(0, 8));
            user.setCreatedAt(Instant.now().toString());
            user.setUpdatedAt(Instant.now().toString());
            user.setStatus("active");

            List<User> users = getAllUsers();
            users.add(user);

            Map<String, Object> data = Map.of("users", users);
            objectMapper.writeValue(new File(dataFilePath), data);

            return user;
        } catch (IOException e) {
            throw new RuntimeException("创建用户失败", e);
        }
    }

    public User updateUser(String id, User updatedUser) {
        try {
            List<User> users = getAllUsers();
            Optional<User> existingUser = users.stream()
                    .filter(user -> user.getId().equals(id))
                    .findFirst();

            if (existingUser.isPresent()) {
                User user = existingUser.get();
                user.setUsername(updatedUser.getUsername());
                user.setRealName(updatedUser.getRealName());
                user.setEmail(updatedUser.getEmail());
                user.setDepartment(updatedUser.getDepartment());
                user.setRole(updatedUser.getRole());
                user.setPhone(updatedUser.getPhone());
                user.setUpdatedAt(Instant.now().toString());

                Map<String, Object> data = Map.of("users", users);
                objectMapper.writeValue(new File(dataFilePath), data);

                return user;
            }
            return null;
        } catch (IOException e) {
            throw new RuntimeException("更新用户失败", e);
        }
    }

    public boolean deleteUser(String id) {
        try {
            List<User> users = getAllUsers();
            boolean removed = users.removeIf(user -> user.getId().equals(id));

            if (removed) {
                Map<String, Object> data = Map.of("users", users);
                objectMapper.writeValue(new File(dataFilePath), data);
            }

            return removed;
        } catch (IOException e) {
            throw new RuntimeException("删除用户失败", e);
        }
    }

    public Optional<User> findByUsername(String username) {
        return getAllUsers().stream()
                .filter(user -> user.getUsername().equalsIgnoreCase(username))
                .findFirst();
    }
}