package com.interfacetest;

public class American implements Eatable {
    @Override
    public void eat() {
        System.out.println("American eat with knife and fork.");
    }
}