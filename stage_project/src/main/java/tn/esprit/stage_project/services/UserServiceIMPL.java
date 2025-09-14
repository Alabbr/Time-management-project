package tn.esprit.stage_project.services;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import tn.esprit.stage_project.entities.User;
import tn.esprit.stage_project.repositories.UserRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserServiceIMPL implements IUserService {

    private final UserRepository userRepository;

    @Override
    public User createUser(User user) {
        log.info("Creating user: {}", user.getEmail());
        return userRepository.save(user);
    }

    @Override
    public User getUserById(Long id) {
        log.info("Fetching user with ID: {}", id);
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + id));
    }

    @Override
    public List<User> getAllUsers() {
        log.info("Fetching all users");
        return userRepository.findAll();
    }

    @Override
    public User updateUser(Long id, User user) {
        log.info("Updating user with ID: {}", id);
        User existingUser = getUserById(id);
        existingUser.setEmail(user.getEmail());
        existingUser.setOutlookEmail(user.getOutlookEmail());
        existingUser.setRole(user.getRole());
        existingUser.setAccessToken(user.getAccessToken());
        existingUser.setRefreshToken(user.getRefreshToken());
        return userRepository.save(existingUser);
    }

    @Override
    public void deleteUser(Long id) {
        log.info("Deleting user with ID: {}", id);
        User user = getUserById(id);
        userRepository.delete(user);
    }}
